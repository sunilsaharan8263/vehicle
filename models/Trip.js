const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vehicle"
  },
  from: String,
  to: String,
  rate: Number,
  commission: Number,
  date: Date,
  details: String
}, { timestamps: true });

module.exports = mongoose.model("Trip", tripSchema);