const Product = require("../models/Product");

// @desc   Get all products with filters
// @route  GET /api/products
const getProducts = async (req, res) => {
  const { category, search, sort, page = 1, limit = 12, trending, featured } = req.query;
  const query = { isActive: true };

  if (category) query.category = category;
  if (trending === "true") query.isTrending = true;
  if (featured === "true") query.isFeatured = true;
  if (search) query.name = { $regex: search, $options: "i" };

  let sortOption = { createdAt: -1 };
  if (sort === "price_asc") sortOption = { price: 1 };
  if (sort === "price_desc") sortOption = { price: -1 };
  if (sort === "rating") sortOption = { rating: -1 };
  if (sort === "discount") sortOption = { discount: -1 };

  const skip = (Number(page) - 1) * Number(limit);
  const total = await Product.countDocuments(query);
  const products = await Product.find(query)
    .populate("category", "name slug")
    .sort(sortOption)
    .skip(skip)
    .limit(Number(limit));

  res.json({
    success: true,
    products,
    pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
  });
};

// @desc   Get single product
// @route  GET /api/products/:id
const getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category", "name slug");
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  res.json({ success: true, product });
};

// @desc   Create product (admin)
// @route  POST /api/products
const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
};

// @desc   Update product (admin)
// @route  PUT /api/products/:id
const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  res.json({ success: true, product });
};

// @desc   Delete product (admin)
// @route  DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  res.json({ success: true, message: "Product deleted" });
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
