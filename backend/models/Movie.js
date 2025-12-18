const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Movie title is required'],
    trim: true
  },
  director: {
    type: String,
    required: [true, 'Director is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: [1, 'Duration must be at least 1 minute']
  },
  genre: [{
    type: String,
    required: true
  }],
  language: {
    type: String,
    required: [true, 'Language is required']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [0, 'Rating must be between 0 and 10'],
    max: [10, 'Rating must be between 0 and 10']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price must be positive']
  },
  cast: [{
    type: String
  }],
  posterUrl: {
    type: String,
    required: [true, 'Poster URL is required']
  },
  trailerUrl: {
    type: String,
    required: [true, 'Trailer URL is required']
  },
  releaseDate: {
    type: Date,
    required: [true, 'Release date is required']
  },
  status: {
    type: String,
    enum: ['NOW_SHOWING', 'UPCOMING'],
    required: [true, 'Status is required']
  }
}, {
  timestamps: true
});

movieSchema.index({ title: 1 });
movieSchema.index({ language: 1 });
movieSchema.index({ status: 1 });

module.exports = mongoose.model('Movie', movieSchema);
