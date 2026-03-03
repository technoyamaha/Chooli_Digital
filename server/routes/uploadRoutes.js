const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { verifyToken } = require("../middleware/authMiddleware");

// single image upload
router.post("/", verifyToken, upload.single("image"), (req, res) => {
  try {
    const fileUrl = `/uploads/${req.file.filename}`;

    res.json({
      success: true,
      url: fileUrl,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Upload failed" });
  }
});

module.exports = router;
