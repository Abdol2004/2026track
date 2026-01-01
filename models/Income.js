const mongoose = require('mongoose');

const incomeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  source: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Sponsorship', 'Freelance', 'Token Rewards', 'NFT Sale', 'DAO Contribution', 'Other'],
    default: 'Other'
  },
  date: { type: Date, required: true },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Income', incomeSchema);



