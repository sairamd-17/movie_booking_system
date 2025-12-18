const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  theatre: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Theatre',
    required: true
  },
  screen: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Screen',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  language: {
    type: String,
    required: true
  },
  availableSeats: {
    type: Number,
    required: true
  },
  bookedSeats: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

showSchema.index({ movie: 1, theatre: 1, date: 1 });
showSchema.index({ date: 1, startTime: 1 });

module.exports = mongoose.model('Show', showSchema);
