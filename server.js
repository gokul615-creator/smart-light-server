const express = require("express");
const app = express();

let deviceState = "OFF";

// parse JSON
app.use(express.json());

// 🔥 SERVE FRONTEND (PWA)
app.use(express.static("public"));

// API: get state
app.get("/state", (req, res) => {
  res.send(deviceState);
});

// API: set state
app.post("/control", (req, res) => {
  const { state } = req.body;

  if (state === "ON" || state === "OFF") {
    deviceState = state;
    console.log("Device state:", deviceState);
    res.sendStatus(200);
  } else {
    res.sendStatus(400);
  }
});

// Render port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
