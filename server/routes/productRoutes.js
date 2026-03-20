// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require("../controllers/productController");
const { adminProtect } = require("../middleware/adminMiddleware");

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", adminProtect, createProduct);
router.put("/:id", adminProtect, updateProduct);
router.delete("/:id", adminProtect, deleteProduct);

module.exports = router;
