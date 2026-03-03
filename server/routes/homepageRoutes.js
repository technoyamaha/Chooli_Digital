const express = require("express");
const router = express.Router();
const { getHomepage,  saveHomepage } = require("../controllers/homepageController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", getHomepage);
router.post("/", verifyToken, saveHomepage);

module.exports = router;
