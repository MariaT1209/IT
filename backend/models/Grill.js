const mongoose = require('mongoose');

const GrillSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    required: true
  },
  pimpName: {
    type: String,
    required: true
  },
  grillName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String, 
  },
  score: {
    type: Number,
    default: 0
  },

  likedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'users'
    }
  ],
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Grill', GrillSchema);