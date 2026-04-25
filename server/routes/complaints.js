const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const jwt = require('jsonwebtoken');

// Middleware to check login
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

// Submit a complaint
router.post('/', auth, async (req, res) => {
    try {
        const { category, title, description } = req.body;
        const complaint = new Complaint({
            userId: req.user.userId,
            category,
            title,
            description
        });
        await complaint.save();
        res.status(201).json({ message: 'Complaint submitted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// Get my complaints
router.get('/my', auth, async (req, res) => {
    try {
        const complaints = await Complaint.find({ userId: req.user.userId })
            .sort({ createdAt: -1 });
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// Get all complaints (admin)
router.get('/all', auth, async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate('userId', 'name mobile village')
            .sort({ createdAt: -1 });
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// Update complaint status (admin)
router.put('/:id', auth, async (req, res) => {
    try {
        const { status, adminReply } = req.body;
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status, adminReply },
            { new: true }
        );
        res.json({ message: 'Complaint updated!', complaint });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

module.exports = router;