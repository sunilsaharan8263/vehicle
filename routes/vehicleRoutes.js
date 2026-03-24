const router = require("express").Router();
const { createVehicle, searchVehicle } = require("../controllers/vehicleController");

router.post("/", createVehicle);
router.get("/", searchVehicle);

module.exports = router;