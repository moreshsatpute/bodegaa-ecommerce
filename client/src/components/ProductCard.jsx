import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiShoppingCart, FiStar, FiHeart } from "react-icons/fi";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((s) => s.auth);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!token) return navigate("/login");
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
  };

  return (
    <Link to={`/product/${product._id}`} className="card group flex flex-col relative overflow-hidden">
      {product.discount > 0 && (
        <span className="absolute top-2 left-2 z-10 bg-primary text-white text-xs font-bold px-2 py-0.5 rounded">
          {product.discount}% OFF
        </span>
      )}
      <button className="absolute top-2 right-2 z-10 text-gray-400 hover:text-red-500 transition">
        <FiHeart size={18} />
      </button>

      {/* Product image */}
      <div className="h-44 bg-gray-50 flex items-center justify-center overflow-hidden rounded-t-xl">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-contain p-3 group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="text-gray-300 text-5xl">📦</div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-primary font-medium mb-1">{product.category?.name}</p>
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1">{product.name}</h3>
        {product.unit && <p className="text-xs text-gray-400 mt-1">{product.unit}</p>}

        {/* Rating */}
        {product.rating > 0 && (
          <div className="flex items-center gap-1 mt-1">
            <FiStar size={11} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-gray-500">{product.rating.toFixed(1)}</span>
          </div>
        )}

        {/* Price row */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-primary font-bold text-base">₹{product.price}</span>
          {product.mrp > product.price && (
            <span className="text-gray-400 text-xs line-through">₹{product.mrp}</span>
          )}
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition ${
            product.stock === 0
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-primary text-white hover:bg-primary-dark active:scale-95"
          }`}
        >
          <FiShoppingCart size={14} />
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </Link>
  );
}
