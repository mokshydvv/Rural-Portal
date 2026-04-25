const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    eligibility: { type: String, required: true },
    deadline: { type: String },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);