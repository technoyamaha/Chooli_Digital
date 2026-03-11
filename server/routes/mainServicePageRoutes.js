const express = require("express");
const router = express.Router();

const {
  getServicesPage,
  saveServicesPage,
} = require("../controllers/mainServicePageController");

const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", getServicesPage);

router.post("/", verifyToken, saveServicesPage);

module.exports = router;