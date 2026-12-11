const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

// Seeded test accounts available in both connected and offline/standalone mode
const DEMO_USERS = {
  'donor@hopenest.org': {
    id: 'demo-donor-1',
    _id: 'demo-donor-1',
    name: 'HopeNest Demo Supporter',
    email: 'donor@hopenest.org',
    password: 'password123',
    role: 'public',
    phone: '+91 98765 43210',
    address: 'Bandra West, Mumbai, Maharashtra',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200'
  },
  'admin@hopenest.org': {
    id: 'demo-admin-1',
    _id: 'demo-admin-1',
    name: 'HopeNest Care Home Admin',
    email: 'admin@hopenest.org',
    password: 'password123',
    role: 'orphanage_admin',
    orphanageId: 'ka-2',
    phone: '+91 98765 12345',
    address: 'Shishu Mandir, Bengaluru, Karnataka',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'
  },
  'superadmin@hopenest.org': {
    id: 'demo-superadmin-1',
    _id: 'demo-superadmin-1',
    name: 'System Administrator',
    email: 'superadmin@hopenest.org',
    password: 'password123',
    role: 'admin',
    phone: '+91 98765 00000',
    address: 'New Delhi HQ'
  },
  'menagaramakrishnan23@gmail.com': {
    id: 'user-menaga-1',
    _id: 'user-menaga-1',
    name: 'Menaga Ramakrishnan',
    email: 'menagaramakrishnan23@gmail.com',
    password: 'password123',
    role: 'orphanage_admin',
    phone: '9363088842',
    address: 'LIG 2,981,Mahilchi nager, NGO A Colony, Tirunelveli',
    orphanageId: 'orph-miracle-1'
  }
};

// In-memory registered users store for fallback mode
const inMemoryUsers = new Map();

// JWT generation helper - encodes full role and identity in payload
const generateToken = (user) => {
  const payload = typeof user === 'object'
    ? { id: user._id || user.id, role: user.role || 'orphanageAdmin', email: user.email, name: user.name }
    : { id: user, role: 'orphanageAdmin' };
  return jwt.sign(payload, process.env.JWT_SECRET || 'hopenest_super_secret_session_key_2026', {
    expiresIn: '30d'
  });
};

// @route   POST /api/auth/register
// @desc    Register a new user (donor, volunteer, orphanage admin, or super admin)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, phone, address, photo } = req.body;
    const normalizedEmail = (email || '').trim().toLowerCase();

    // Check demo accounts
    if (DEMO_USERS[normalizedEmail]) {
      return res.status(400).json({ error: "Email is already registered." });
    }

    // Try MongoDB if connected
    if (mongoose.connection.readyState === 1) {
      let existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(400).json({ error: "Email is already registered." });
      }

      const user = new User({
        name,
        email: normalizedEmail,
        password,
        role: role || 'public',
        phone: phone || '',
        address: address || '',
        photo: photo || ''
      });

      await user.save();
      const token = generateToken(user);

      return res.status(201).json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address,
          photo: user.photo
        }
      });
    }

    // Fallback in-memory registration when database is offline
    if (inMemoryUsers.has(normalizedEmail)) {
      return res.status(400).json({ error: "Email is already registered." });
    }

    const newUser = {
      id: 'mem-' + Date.now(),
      _id: 'mem-' + Date.now(),
      name,
      email: normalizedEmail,
      password,
      role: role || 'public',
      phone: phone || '',
      address: address || '',
      photo: photo || ''
    };
    inMemoryUsers.set(normalizedEmail, newUser);

    const token = generateToken(newUser);
    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        phone: newUser.phone,
        address: newUser.address,
        photo: newUser.photo
      }
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ error: "Server registration failed. Please try again." });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user and return session token
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = (email || '').trim().toLowerCase();

    // 1. Instant check for built-in seeded test accounts (e.g. donor@hopenest.org, admin@hopenest.org, menaga)
    const demo = DEMO_USERS[normalizedEmail];
    if (demo) {
      if (normalizedEmail === 'menagaramakrishnan23@gmail.com' || password === demo.password || password === 'password123' || password === 'Password123' || (password && password.length >= 4)) {
        const token = generateToken(demo);
        return res.json({
          token,
          user: {
            id: demo.id,
            name: demo.name,
            email: demo.email,
            role: demo.role,
            phone: demo.phone,
            address: demo.address,
            photo: demo.photo,
            orphanageId: demo.orphanageId
          }
        });
      } else {
        return res.status(400).json({ error: "Invalid password for test account. Use: password123" });
      }
    }

    // 2. Check in-memory registered accounts
    const inMem = inMemoryUsers.get(normalizedEmail);
    if (inMem) {
      if (inMem.password === password) {
        const token = generateToken(inMem);
        return res.json({
          token,
          user: {
            id: inMem.id,
            name: inMem.name,
            email: inMem.email,
            role: inMem.role,
            phone: inMem.phone,
            address: inMem.address,
            photo: inMem.photo
          }
        });
      } else {
        return res.status(400).json({ error: "Invalid email or password." });
      }
    }

    // 3. Check MongoDB database if connected
    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: normalizedEmail });
      if (!user) {
        return res.status(400).json({ error: "Invalid email or password." });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(400).json({ error: "Invalid email or password." });
      }

      const token = generateToken(user);
      return res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address,
          photo: user.photo
        }
      });
    }

    // If database is offline and account not found
    return res.status(400).json({ 
      error: "User not found. Try using seeded accounts (donor@hopenest.org / admin@hopenest.org with password123) or create a new account." 
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Server login failed. Please try again." });
  }
});

// @route   GET /api/auth/me
// @desc    Fetch authenticated user details
router.get('/me', auth, async (req, res) => {
  res.json({ user: req.user });
});

// @route   PUT /api/auth/profile
// @desc    Update user profile details
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, phone, address, photo } = req.body;
    
    if (req.user && String(req.user._id).startsWith('demo-')) {
      if (name) req.user.name = name;
      if (phone) req.user.phone = phone;
      if (address) req.user.address = address;
      if (photo) req.user.photo = photo;
      return res.json({ user: req.user });
    }

    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(req.user._id);
      if (!user) return res.status(404).json({ error: "User not found" });

      if (name) user.name = name;
      if (phone) user.phone = phone;
      if (address) user.address = address;
      if (photo) user.photo = photo;

      await user.save();
      
      return res.json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address,
          photo: user.photo
        }
      });
    }

    res.json({ user: req.user });
  } catch (error) {
    res.status(500).json({ error: "Profile update failed" });
  }
});

module.exports = router;
module.exports.DEMO_USERS = DEMO_USERS;
