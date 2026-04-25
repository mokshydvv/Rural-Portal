const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// REGISTER
router.post('/register', async (req, res) => {
    try {
        const { name, mobile, password, village, district } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ mobile });
        if (existingUser) {
            return res.status(400).json({ message: 'Mobile number already registered' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = new User({
            name,
            mobile,
            password: hashedPassword,
            village,
            district
        });

        await user.save();
        res.status(201).json({ message: 'User registered successfully!' });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { mobile, password } = req.body;

        console.log('Login attempt:', mobile);

        // Check if user exists
        const user = await User.findOne({ mobile: mobile.trim() });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        console.log('User found:', user.name);

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        console.log('Password match:', isMatch);

        if (!isMatch) {
            return res.status(400).json({ message: 'Wrong password' });
        }

        // Create token
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                mobile: user.mobile,
                village: user.village,
                role: user.role
            }
        });

    } catch (error) {
        console.log('Login error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;