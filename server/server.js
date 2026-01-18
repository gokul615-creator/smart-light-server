const express = require("express");
const path = require("path");

const app = express();

// Store ON / OFF
let deviceState = "OFF";

// Parse JSON
app.use(express.json());

// 👉 VERY IMPORTANT: Serve web folder
app.use(express.static(path.join(__dirname, "../web")));

// Control endpoint (called by buttons)
app.post("/control", (req, res) => {
  deviceState = req.body.state;
  console.log("Device state:", deviceState);
  res.send("OK");
});

// State endpoint (called by ESP8266)
app.get("/state", (req, res) => {
  res.send(deviceState);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
