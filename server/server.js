const express = require("express");
const WebSocket = require("ws");

const app = express();
app.use(express.json());

let lightState = "OFF";

// HTTP (for UI fallback)
app.get("/state", (req, res) => {
  res.send(lightState);
});

app.post("/control", (req, res) => {
  lightState = req.body.state;
  broadcast(lightState);
  res.send("OK");
});

// SERVER
const server = app.listen(process.env.PORT || 10000, () => {
  console.log("Server running");
});

// WEBSOCKET
const wss = new WebSocket.Server({ server, path: "/ws" });


function broadcast(state) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(state);
    }
  });
}

wss.on("connection", ws => {
  console.log("ESP connected");
  ws.send(lightState); // send current state immediately
});
