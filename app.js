const express = require("express");
const app = express();

app.use(express.json());

const playerRoutes = require("./routes/playerRoutes");

app.use("/api/players", playerRoutes);

app.get("/", (req, res) => {
    res.send("Football Club API is running!");
});

module.exports = app;