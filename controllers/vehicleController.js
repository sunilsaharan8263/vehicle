const Vehicle = require("../models/Vehicle");

exports.createVehicle = async (req, res) => {
  const vehicle = await Vehicle.create(req.body);
  res.json(vehicle);
};

exports.searchVehicle = async (req, res) => {
  const search = req.query.search || "";

  const vehicles = await Vehicle.find({
    vehicleNumber: { $regex: search, $options: "i" }
  });

  res.json(vehicles);
};