const express = require("express");
const router = express.Router();

const {
  getAboutPage,
  saveAboutPage,
} = require("../controllers/aboutPageController");

const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", getAboutPage);
router.post("/", verifyToken, saveAboutPage);

module.exports = router;