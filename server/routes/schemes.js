const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Not authorized' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ message: 'Invalid token' });
    }
};

// Get all schemes
router.get('/', auth, async (req, res) => {
    try {
        const schemes = await Scheme.find().sort({ createdAt: -1 });
        res.json(schemes);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Add scheme (admin only)
router.post('/', auth, async (req, res) => {
    try {
        const { name, description, eligibility, deadline } = req.body;
        const scheme = new Scheme({ name, description, eligibility, deadline, postedBy: req.user.userId });
        await scheme.save();
        res.status(201).json({ message: 'Scheme added!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;