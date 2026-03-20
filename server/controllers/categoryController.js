const Category = require("../models/Category");

const getCategories = async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ sortOrder: 1 });
  res.json({ success: true, categories });
};

const getCategory = async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug });
  if (!category) return res.status(404).json({ success: false, message: "Category not found" });
  res.json({ success: true, category });
};

const createCategory = async (req, res) => {
  const { name, image, description, sortOrder } = req.body;
  const slug = name.toLowerCase().replace(/\s+/g, "-");
  const category = await Category.create({ name, slug, image, description, sortOrder });
  res.status(201).json({ success: true, category });
};

const updateCategory = async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) return res.status(404).json({ success: false, message: "Category not found" });
  res.json({ success: true, category });
};

const deleteCategory = async (req, res) => {
  await Category.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json({ success: true, message: "Category deleted" });
};

module.exports = { getCategories, getCategory, createCategory, updateCategory, deleteCategory };
