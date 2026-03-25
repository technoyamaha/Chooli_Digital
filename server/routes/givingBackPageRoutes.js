const express = require("express");
const router = express.Router();

const {
  getGivingBackPage,
  saveGivingBackPage,
} = require("../controllers/givingBackPageController");

const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", getGivingBackPage);
router.post("/", verifyToken, saveGivingBackPage);

module.exports = router;