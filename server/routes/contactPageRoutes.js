const express = require("express");
const router = express.Router();

const {
  getContactPage,
  saveContactPage,
} = require("../controllers/contactPageController");

const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", getContactPage);
router.post("/", verifyToken, saveContactPage);

module.exports = router;