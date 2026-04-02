const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
  const response = "soil humidity place holder";
  res.json({ soil: response });
});

module.exports = router;
