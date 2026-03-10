const express = require("express");
const router = express.Router();

const {
  getServicePage,
  saveServicePage,
} = require("../controllers/servicePageController");

const { verifyToken } = require("../middleware/authMiddleware");

router.get("/:slug", getServicePage);
// router.post("/:slug", verifyToken, saveServicePage);

module.exports = router;