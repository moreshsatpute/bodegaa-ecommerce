import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart, updateCartItem, removeFromCart } from "../features/cart/cartSlice";
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiArrowLeft, FiTruck } from "react-icons/fi";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total, loading } = useSelector((s) => s.cart);

  useEffect(() => { dispatch(fetchCart()); }, []);

  const subtotal = total;
  const delivery = subtotal >= 500 ? 0 : 40;
  const finalTotal = subtotal + delivery;

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-4">
      {[...Array(3)].map((_, i) => <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-28" />)}
    </div>
  );

  if (items.length === 0) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-gray-400 gap-4">
      <FiShoppingBag size={64} strokeWidth={1.5} />
      <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
      <p className="text-sm">Add some products to continue shopping</p>
      <Link to="/products" className="btn-primary mt-2">Browse Products</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary mb-5 transition">
        <FiArrowLeft size={16} /> Continue Shopping
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart <span className="text-primary">({items.length} items)</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            product && (
              <div key={product._id} className="card p-4 flex gap-4">
                <Link to={`/product/${product._id}`} className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {product.images?.[0] ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-contain p-1" />
                  ) : <span className="text-3xl">📦</span>}
                </Link>

                <div className="flex-1 min-w-0">
                  <Link to={`/product/${product._id}`} className="font-semibold text-gray-800 hover:text-primary transition line-clamp-1">{product.name}</Link>
                  <p className="text-xs text-gray-400 mt-0.5">{product.unit}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-primary font-bold">₹{product.price}</span>
                    {product.mrp > product.price && <span className="text-xs text-gray-400 line-through">₹{product.mrp}</span>}
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button onClick={() => dispatch(updateCartItem({ productId: product._id, quantity: quantity - 1 }))} className="px-2.5 py-1.5 hover:bg-gray-100 transition text-gray-600">
                        <FiMinus size={14} />
                      </button>
                      <span className="px-3 py-1.5 text-sm font-semibold border-x border-gray-200">{quantity}</span>
                      <button onClick={() => dispatch(updateCartItem({ productId: product._id, quantity: quantity + 1 }))} className="px-2.5 py-1.5 hover:bg-gray-100 transition text-gray-600">
                        <FiPlus size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-gray-800">₹{(product.price * quantity).toFixed(2)}</span>
                      <button onClick={() => dispatch(removeFromCart(product._id))} className="text-gray-400 hover:text-red-500 transition p-1">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-5 sticky top-24">
            <h2 className="font-bold text-gray-800 text-lg mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.length} items)</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-1"><FiTruck size={14} /> Delivery</span>
                {delivery === 0 ? (
                  <span className="text-green-600 font-medium">FREE</span>
                ) : <span>₹{delivery}</span>}
              </div>
              {delivery > 0 && (
                <p className="text-xs text-orange-500 bg-orange-50 rounded-lg p-2">
                  Add ₹{500 - subtotal} more for free delivery!
                </p>
              )}
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-gray-900 text-base">
                  <span>Total Amount</span>
                  <span className="text-primary">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button className="btn-primary w-full mt-5 py-3 text-base" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </button>
            <Link to="/products" className="block text-center text-sm text-primary mt-3 hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
