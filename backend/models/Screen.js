const mongoose = require('mongoose');

const screenSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Screen name is required']
  },
  theatre: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Theatre',
    required: true
  },
  seatLayout: {
    rows: {
      type: Number,
      required: true
    },
    columns: {
      type: Number,
      required: true
    },
    categories: [{
      name: String,
      price: Number,
      rows: [String]
    }]
  },
  totalSeats: {
    type: Number,
    required: true
  },
  screenType: {
    type: String,
    enum: ['2D', '3D', 'IMAX', '4DX'],
    default: '2D'
  }
}, {
  timestamps: true
});

screenSchema.index({ theatre: 1 });

module.exports = mongoose.model('Screen', screenSchema);
