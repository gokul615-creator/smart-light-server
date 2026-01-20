const express = require("express");
const app = express();

let deviceState = "OFF";

app.use(express.json());
app.use(express.static("public")); // serve UI

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.get("/state", (req, res) => {
  res.send(deviceState);
});

app.post("/control", (req, res) => {
  const { state } = req.body;
  if (state === "ON" || state === "OFF") {
    deviceState = state;
    res.sendStatus(200);
  } else {
    res.sendStatus(400);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
