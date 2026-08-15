const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  director: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  plot: {
    type: String,
    required: true,
  },
  posterUrl: {
    type: String,
  },
  rating: {
    type: Number,
    default: 0,
  }
}, { timestamps: true });

module.exports = mongoose.model('Movie', MovieSchema);
