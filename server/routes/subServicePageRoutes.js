
const express = require("express");
const router = express.Router();

const {
  getPayPerClickPage,
  savePayPerClickPage,
  getWebDevelopmentPage,
  saveWebDevelopmentPage,
} = require("../controllers/subServicePageController");

const { verifyToken } = require("../middleware/authMiddleware");

// Fixed routes only
router.get("/pay-per-click", getPayPerClickPage);
router.post("/pay-per-click", verifyToken, savePayPerClickPage);

router.get("/web-dev", getWebDevelopmentPage);
router.post("/web-dev", verifyToken, saveWebDevelopmentPage);

module.exports = router;