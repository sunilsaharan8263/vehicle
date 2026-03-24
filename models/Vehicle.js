const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: String,
  driverName: String,
  driverPhone: String
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);