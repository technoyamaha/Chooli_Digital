// const express = require("express");
// const router = express.Router();

// const {
//   getServicePage,
//   saveServicePage,
// } = require("../controllers/subServicePageController");

// const { verifyToken } = require("../middleware/authMiddleware");

// router.get("/:slug", getServicePage);
// router.post("/:slug", verifyToken, saveServicePage);

// module.exports = router;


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

// router.get("/web-development", getWebDevelopmentPage);
// router.post("/web-development", verifyToken, saveWebDevelopmentPage);
router.get("/web-dev", getWebDevelopmentPage);
router.post("/web-dev", verifyToken, saveWebDevelopmentPage);

module.exports = router;