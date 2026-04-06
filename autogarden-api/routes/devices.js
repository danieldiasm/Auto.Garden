const express = require("express");
const router = express.Router();

const soilProbe = require("../services/soilProbe");
const waterPump = require("../services/waterPump");
const devices = require("../services/device");

router.get("/", async (req, res) => {
  const response = await devices.listDevices();
  res.json(response);
});

router.get("/:id/probeSoil", async (req, res) => {
  const { id } = req.params;
  const data = await soilProbe.readSoil(id);
  res.json(data);
});

router.get("/:id/waterPump/Status", async (req, res) => {
  const { id } = req.params;
  const data = await waterPump.getPumpStatus(id);
  res.json(data);
});

router.post("/:id/waterPump/On", async (req, res) => {
  const { id } = req.params;
  const response = waterPump.activatePump;
  res.json(response);
});

router.post("/:id/waterPump/Off", async (req, res) => {
  const { id } = req.params;
  const response = waterPump.deactivatePump;
  res.json(response);
});

module.exports = router;
