const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    country: {type: String, required: true},
    role: {type: String},
  },
  { timestamps: true } // adds createdAt and updatedAt
);

const User = mongoose.model("User", userSchema);
module.exports = User