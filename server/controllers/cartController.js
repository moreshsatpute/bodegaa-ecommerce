const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
  const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  res.json({ success: true, cart, total });
};

const addToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  if (product.stock < quantity) return res.status(400).json({ success: false, message: "Insufficient stock" });

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const existingIndex = cart.items.findIndex((i) => i.product.toString() === productId);
  if (existingIndex >= 0) {
    cart.items[existingIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }
  await cart.save();
  cart = await cart.populate("items.product");
  const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  res.json({ success: true, message: "Added to cart", cart, total });
};

const updateCartItem = async (req, res) => {
  const { productId, quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

  const item = cart.items.find((i) => i.product.toString() === productId);
  if (!item) return res.status(404).json({ success: false, message: "Item not in cart" });

  if (quantity <= 0) {
    cart.items = cart.items.filter((i) => i.product.toString() !== productId);
  } else {
    item.quantity = quantity;
  }
  await cart.save();
  await cart.populate("items.product");
  const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  res.json({ success: true, cart, total });
};

const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });
  cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
  await cart.save();
  await cart.populate("items.product");
  const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  res.json({ success: true, message: "Item removed", cart, total });
};

const clearCart = async (req, res) => {
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  res.json({ success: true, message: "Cart cleared" });
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
