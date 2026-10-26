const express = require("express");
const router = express.Router();
const {
  getAllPages,
  getPageById,
  getPageBySlug,
  createPage,
  duplicatePage,
  updatePage,
  deletePage,
  reorderPages,
  getAllPagesAdmin,
  getAvailableParentPages,
} = require("../controllers/pageController");
const { verifyToken } = require("../middleware/authMiddleware");
const { checkRole } = require("../middleware/roleMiddleware");

router.get("/", getAllPages);

router.get(
  "/public",
  verifyToken,
  checkRole(["Editor", "Admin"]),
  getAllPagesAdmin,
);

router.put(
  "/reorder",
  verifyToken,
  checkRole(["Editor", "Admin"]),
  reorderPages,
);


router.get("/slug/:slug", getPageBySlug);
router.get('/parent-options', verifyToken, checkRole(['Editor', 'Admin']), getAvailableParentPages);


router.get(
  "/:id/parent-options",
  verifyToken,
  checkRole(["Editor", "Admin"]),
  getAvailableParentPages,
);

router.get("/:id", verifyToken, checkRole(["Editor", "Admin"]), getPageById);


router.post("/", verifyToken, checkRole(["Editor", "Admin"]), createPage);
router.post("/:id/duplicate", verifyToken, checkRole(["Editor", "Admin"]), duplicatePage);
router.put("/:id", verifyToken, checkRole(["Editor", "Admin"]), updatePage);
router.delete("/:id", verifyToken, checkRole(["Editor", "Admin"]), deletePage);

module.exports = router;
