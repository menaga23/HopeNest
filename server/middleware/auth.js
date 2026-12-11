const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

const DEMO_USERS_MAP = {
  'demo-donor-1': {
    _id: 'demo-donor-1',
    id: 'demo-donor-1',
    name: 'HopeNest Demo Supporter',
    email: 'donor@hopenest.org',
    role: 'public',
    phone: '+91 98765 43210',
    address: 'Bandra West, Mumbai, Maharashtra'
  },
  'demo-admin-1': {
    _id: 'demo-admin-1',
    id: 'demo-admin-1',
    name: 'HopeNest Care Home Admin',
    email: 'admin@hopenest.org',
    role: 'orphanageAdmin',
    orphanageId: 'ka-2',
    phone: '+91 98765 12345',
    address: 'Shishu Mandir, Bengaluru, Karnataka'
  },
  'demo-superadmin-1': {
    _id: 'demo-superadmin-1',
    id: 'demo-superadmin-1',
    name: 'System Administrator',
    email: 'superadmin@hopenest.org',
    role: 'superAdmin',
    phone: '+91 98765 00000',
    address: 'New Delhi HQ'
  }
};

// Middleware to authenticate any request using JWT header
const auth = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: "Access denied. No token provided." });
    }

    const token = authHeader.replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'hopenest_super_secret_session_key_2026');
    
    // Check if demo user
    if (decoded && decoded.id && DEMO_USERS_MAP[decoded.id]) {
      req.user = DEMO_USERS_MAP[decoded.id];
      return next();
    }

    if (decoded && String(decoded.id).startsWith('demo-')) {
      req.user = {
        _id: decoded.id,
        id: decoded.id,
        name: decoded.name || 'Demo User',
        email: decoded.email || 'donor@hopenest.org',
        role: decoded.role || 'orphanageAdmin'
      };
      return next();
    }

    // Check MongoDB if connected
    if (mongoose.connection.readyState === 1) {
      try {
        const user = await User.findById(decoded.id).select('-password');
        if (user) {
          req.user = user;
          return next();
        }
      } catch (e) {}
    }

    // Fallback user object using decoded JWT credentials
    req.user = {
      _id: decoded.id,
      id: decoded.id,
      name: decoded.name || 'HopeNest Admin',
      email: decoded.email || 'admin@hopenest.org',
      role: decoded.role || 'orphanageAdmin'
    };
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid session token. Please log in again." });
  }
};

// Role normalization helper to seamlessly support all role variants
const normalizeRole = (r) => {
  if (!r) return 'public';
  const clean = String(r).toLowerCase().replace(/[^a-z]/g, '');
  if (clean.includes('super')) return 'superAdmin';
  if (clean.includes('orphan') || clean.includes('admin')) return 'orphanageAdmin';
  return 'public';
};

// Middleware to enforce specific roles (public, orphanageAdmin, superAdmin)
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized access." });
    }
    
    const allowedRoles = (Array.isArray(roles) ? roles : [roles]).map(normalizeRole);
    const userRole = normalizeRole(req.user.role);
    
    // SuperAdmin can access any admin endpoint, or match allowed role
    if (userRole === 'superAdmin' || allowedRoles.includes(userRole)) {
      return next();
    }
    
    return res.status(403).json({ error: "Forbidden. Insufficient permissions." });
  };
};

module.exports = { auth, requireRole, normalizeRole };
