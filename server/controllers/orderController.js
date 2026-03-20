const Order = require("../models/Order");
const Cart = require("../models/Cart");

const placeOrder = async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || cart.items.length === 0)
    return res.status(400).json({ success: false, message: "Cart is empty" });

  const items = cart.items.map((i) => ({
    product: i.product._id,
    name: i.product.name,
    image: i.product.images[0] || "",
    price: i.product.price,
    quantity: i.quantity,
  }));

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryCharge = subtotal >= 500 ? 0 : 40;
  const totalAmount = subtotal + deliveryCharge;

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    paymentMethod,
    subtotal,
    deliveryCharge,
    totalAmount,
  });

  // Clear cart after order
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

  res.status(201).json({ success: true, message: "Order placed!", order });
};

const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
};

const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name phone");
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });
  if (order.user._id.toString() !== req.user._id.toString())
    return res.status(403).json({ success: false, message: "Not authorized" });
  res.json({ success: true, order });
};

module.exports = { placeOrder, getMyOrders, getOrderById };
