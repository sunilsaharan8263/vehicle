const router = require("express").Router();
const { addTrip, getTrips } = require("../controllers/tripController");

router.post("/", addTrip);
router.get("/:id", getTrips);

module.exports = router;