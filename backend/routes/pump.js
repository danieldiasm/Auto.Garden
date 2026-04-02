const express = require("express");
const router = express.Router();

router.get("/on", async (req, res) => {
  const response = "pump on";
  res.json({ status: response });
});

router.get("/off", async (req, res) => {
  const response = "pump off";
  res.json({ soil: response });
});

module.exports = router;
