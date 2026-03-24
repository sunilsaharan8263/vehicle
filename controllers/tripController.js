const Trip = require("../models/Trip");

exports.addTrip = async (req, res) => {
  const trip = await Trip.create(req.body);
  res.json(trip);
};

exports.getTrips = async (req, res) => {
  const trips = await Trip.find({ vehicleId: req.params.id })
    .sort({ date: -1 });

  res.json(trips);
};