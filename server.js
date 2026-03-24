const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = __dirname + "/data.json";

// safe read
const readData = () => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify({ vehicles: [], trips: [] }));
    }

    const file = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(file || '{"vehicles":[],"trips":[]}');
  } catch (err) {
    console.log("JSON Error Fixing...");
    const defaultData = { vehicles: [], trips: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
    return defaultData;
  }
};

// safe write
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

app.get("/", (req, res) => {
  res.send("API Running ✅");
});

// ➕ Add Vehicle
app.post("/api/vehicles", (req, res) => {
  const data = readData();

  const newVehicle = {
    id: Date.now().toString(),
    ...req.body
  };

  data.vehicles.push(newVehicle);
  writeData(data);

  res.json(newVehicle);
});

// 🔍 Get Vehicles
app.get("/api/vehicles", (req, res) => {
  const { search = "" } = req.query;
  const data = readData();

  const result = data.vehicles.filter(v =>
    v.vehicleNumber.toLowerCase().includes(search.toLowerCase())
  );

  res.json(result);
});

// ➕ Add Trip
app.post("/api/trips", (req, res) => {
  const data = readData();

  const newTrip = {
    id: Date.now().toString(),
    ...req.body
  };

  data.trips.push(newTrip);
  writeData(data);

  res.json(newTrip);
});

// 📜 Get Trips
app.get("/api/trips/:vehicleId", (req, res) => {
  const data = readData();

  const trips = data.trips.filter(
    t => t.vehicleId === req.params.vehicleId
  );

  res.json(trips.reverse());
});

app.listen(5000, () => console.log("Server running on 5000"));