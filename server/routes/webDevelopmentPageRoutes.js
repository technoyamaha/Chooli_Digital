const express = require("express");
const router = express.Router();

const {
  getWebDevelopmentPage,
  saveWebDevelopmentPage,
} = require("../controllers/webDevelopmentPageController");

const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", getWebDevelopmentPage);
router.post("/", verifyToken, saveWebDevelopmentPage);

module.exports = router;