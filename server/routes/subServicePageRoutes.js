
const express = require("express");
const router = express.Router();

const {
  getPayPerClickPage,
  savePayPerClickPage,
  getWebDevelopmentPage,
  saveWebDevelopmentPage,
} = require("../controllers/subServicePageController");

const { verifyToken } = require("../middleware/authMiddleware");

// Header requests the service collection to build its dropdown. The public
// service pages below are fixed slugs, so return an empty collection when no
// dynamic service registry is configured instead of responding with 404.
router.get("/", (req, res) => {
  res.json({ services: [] });
});

// Fixed routes only
router.get("/pay-per-click", getPayPerClickPage);
router.post("/pay-per-click", verifyToken, savePayPerClickPage);

router.get("/web-dev", getWebDevelopmentPage);
router.post("/web-dev", verifyToken, saveWebDevelopmentPage);

module.exports = router;
