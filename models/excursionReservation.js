const mongoose = require("mongoose");

const excursionReservationSchema = new mongoose.Schema(
  {
    excursionType: {
      type: String,
      required: true,
    },
    peopleCount: {
      type: Number,
      required: true,
      min: 1,
    },
    startDate: {
      type: Date,
      required: true,
    },
    userId : {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    }
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

const ExcursionReservation = mongoose.model("ExcursionReservation", excursionReservationSchema);

module.exports = ExcursionReservation;
