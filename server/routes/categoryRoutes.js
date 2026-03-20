const express = require("express");
const router = express.Router();
const { getCategories, getCategory, createCategory, updateCategory, deleteCategory } = require("../controllers/categoryController");
const { adminProtect } = require("../middleware/adminMiddleware");

router.get("/", getCategories);
router.get("/:slug", getCategory);
router.post("/", adminProtect, createCategory);
router.put("/:id", adminProtect, updateCategory);
router.delete("/:id", adminProtect, deleteCategory);

module.exports = router;
