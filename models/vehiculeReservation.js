const mongoose = require('mongoose');

const vehiculeReservationSchema = new mongoose.Schema({
  seatCount: {
    type: Number,
    required: true,
    min: 4
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true,
  },
  from: {
    type: String,
    required: true,
    trim: true
  },
  to: {
    type: String,
    required: true,
    trim: true
  },
  userId : {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  }
}, {
  timestamps: true // adds createdAt and updatedAt
});

const VehiculeReservation = mongoose.model('VehiculeReservation', vehiculeReservationSchema);

module.exports = VehiculeReservation;