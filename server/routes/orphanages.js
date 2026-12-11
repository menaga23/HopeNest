const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Orphanage = require('../models/Orphanage');
const User = require('../models/User');
const { auth, requireRole } = require('../middleware/auth');

// In-memory registered orphanages for offline/standalone mode
const inMemoryOrphanages = new Map();

inMemoryOrphanages.set('orph-miracle-1', {
  _id: 'orph-miracle-1',
  id: 'orph-miracle-1',
  name: 'Miracle Orphanage',
  city: 'Tirunelveli',
  address: 'LIG 2,981,Mahilchi nager, NGO A Colony',
  description: 'This orphanage has been there since 2005 which has 40 children.',
  capacity: 40,
  currentChildren: 40,
  contact: { phone: '9363088842', email: 'menagaramakrishnan23@gmail.com' },
  adminId: 'user-menaga-1',
  isApproved: true,
  verified: true,
  needs: []
});

// @route   GET /api/orphanages
// @desc    Retrieve all orphanages with filtering (city, capacity, approval, admin)
router.get('/', async (req, res) => {
  try {
    const { city, capacity, adminId, all } = req.query;

    // Check in-memory orphanages first if adminId is requested
    if (adminId) {
      const memMatches = [];
      for (const orph of inMemoryOrphanages.values()) {
        if (String(orph.adminId) === String(adminId)) {
          memMatches.push(orph);
        }
      }
      if (memMatches.length > 0) {
        return res.json(memMatches);
      }
    }

    if (mongoose.connection.readyState === 1) {
      let query = {};
      if (all !== 'true') {
        query.isApproved = true;
      }
      if (city) {
        query.city = { $regex: new RegExp(city, 'i') };
      }
      if (capacity) {
        query.capacity = { $gte: parseInt(capacity) };
      }
      if (adminId) {
        if (mongoose.Types.ObjectId.isValid(adminId)) {
          query.adminId = adminId;
        } else {
          return res.json([]);
        }
      }

      const orphanages = await Orphanage.find(query).populate('adminId', 'name email');
      return res.json(orphanages);
    }

    // Offline / Standalone response
    const allMem = Array.from(inMemoryOrphanages.values());
    res.json(allMem);
  } catch (error) {
    console.error("Fetch Orphanages Error:", error);
    const allMem = Array.from(inMemoryOrphanages.values());
    res.json(allMem);
  }
});

// @route   GET /api/orphanages/:id
// @desc    Retrieve details for a single orphanage
router.get('/:id', async (req, res) => {
  try {
    if (inMemoryOrphanages.has(req.params.id)) {
      return res.json(inMemoryOrphanages.get(req.params.id));
    }

    if (mongoose.connection.readyState === 1) {
      const orphanage = await Orphanage.findById(req.params.id).populate('adminId', 'name email');
      if (!orphanage) {
        return res.status(404).json({ error: "Orphanage not found." });
      }
      return res.json(orphanage);
    }

    res.status(404).json({ error: "Orphanage not found." });
  } catch (error) {
    console.error("Fetch Orphanage Error:", error);
    res.status(500).json({ error: "Failed to fetch orphanage details." });
  }
});

// @route   POST /api/orphanages
// @desc    Create/Register a new orphanage (open to any authenticated user establishing their care home)
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, address, city, location, capacity, contact, photos } = req.body;
    const userId = req.user._id || req.user.id;

    // Promote user role to orphanageAdmin upon registering an orphanage
    req.user.role = 'orphanageAdmin';

    if (mongoose.connection.readyState === 1) {
      // Check if admin already registered an orphanage
      const existing = await Orphanage.findOne({ adminId: userId });
      if (existing && req.user.role !== 'superAdmin') {
        return res.status(400).json({ error: "An admin account can only register one orphanage." });
      }

      const orphanage = new Orphanage({
        name,
        description,
        address,
        city,
        location: location || { lat: 12.9716, lng: 77.5946 },
        capacity: parseInt(capacity) || 40,
        photos: photos || [],
        contact: contact || { phone: req.user.phone, email: req.user.email },
        adminId: userId,
        isApproved: true
      });

      await orphanage.save();
      try {
        await User.findByIdAndUpdate(userId, { role: 'orphanageAdmin' });
      } catch (e) {}

      return res.status(201).json(orphanage);
    }

    // In-Memory Fallback
    const newOrphanage = {
      _id: 'orph-' + Date.now(),
      name,
      description: description || '',
      address: address || '',
      city: city || '',
      location: location || { lat: 12.9716, lng: 77.5946 },
      capacity: parseInt(capacity) || 40,
      currentChildren: 0,
      photos: photos || ['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600'],
      contact: contact || { phone: req.user.phone || '', email: req.user.email || '' },
      adminId: userId,
      isApproved: true,
      verified: true,
      needs: []
    };
    inMemoryOrphanages.set(newOrphanage._id, newOrphanage);

    res.status(201).json(newOrphanage);
  } catch (error) {
    console.error("Create Orphanage Error:", error);
    res.status(500).json({ error: "Failed to submit orphanage application." });
  }
});

// @route   PUT /api/orphanages/:id
// @desc    Update orphanage details (name, description, capacity, needs list)
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, description, address, city, location, capacity, needs, contact, isApproved } = req.body;
    
    if (inMemoryOrphanages.has(req.params.id)) {
      const orph = inMemoryOrphanages.get(req.params.id);
      if (name) orph.name = name;
      if (description) orph.description = description;
      if (address) orph.address = address;
      if (city) orph.city = city;
      if (capacity !== undefined) orph.capacity = capacity;
      if (needs) orph.needs = needs;
      if (contact) orph.contact = contact;
      return res.json(orph);
    }

    if (mongoose.connection.readyState === 1) {
      const orphanage = await Orphanage.findById(req.params.id);
      if (!orphanage) {
        return res.status(404).json({ error: "Orphanage not found." });
      }

      if (name) orphanage.name = name;
      if (description) orphanage.description = description;
      if (address) orphanage.address = address;
      if (city) orphanage.city = city;
      if (location) orphanage.location = location;
      if (capacity !== undefined) orphanage.capacity = capacity;
      if (needs) orphanage.needs = needs;
      if (contact) orphanage.contact = contact;
      if (isApproved !== undefined) orphanage.isApproved = isApproved;

      await orphanage.save();
      return res.json(orphanage);
    }

    res.status(404).json({ error: "Orphanage not found." });
  } catch (error) {
    res.status(500).json({ error: "Failed to update orphanage." });
  }
});

module.exports = router;
