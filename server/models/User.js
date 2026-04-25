const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    mobile: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    village: { type: String },
    district: { type: String },
    role: { type: String, enum: ['villager', 'admin'], default: 'villager' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);