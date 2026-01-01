const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  platform: { 
    type: String, 
    enum: ['Twitter', 'LinkedIn', 'Medium', 'Mirror', 'Lens', 'Farcaster', 'Other'],
    default: 'Twitter'
  },
  status: { 
    type: String, 
    enum: ['draft', 'published'], 
    default: 'draft' 
  },
  draftContent: { type: String },
  scheduledDate: { type: Date },
  publishedAt: { type: Date },
  challengeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge' },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

topicSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Topic', topicSchema);