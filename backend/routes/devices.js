const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
  const response = await devices.listAvailable();
  res.json({ soil: response });
});

router.get("/:id/soil", async (req, res) => {
  const { id } = req.params;
  const data = await soil.readSoil(id);
  res.json(data);
});

router.get("/:id/pump", async (req, res) => {
  const { id } = req.params;
  const data = await waterPump.getPumpStatus(id);
  res.json(data);
});

router.post("/:id/on", async (req, res) => {
  const { id } = req.params;
  const response = `Pump ${id} on`;
  res.json({ status: response });
});

router.post("/:id/off", async (req, res) => {
  const { id } = req.params;
  const response = `Pump ${id} off`;
  res.json({ soil: response });
});

module.exports = router;
