import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../features/product/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import { FiStar, FiShoppingCart, FiHeart, FiArrowLeft, FiMinus, FiPlus, FiTruck, FiRefreshCw, FiShield } from "react-icons/fi";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { product, loading } = useSelector((s) => s.products);
  const { token } = useSelector((s) => s.auth);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    dispatch(fetchProduct(id));
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-200 rounded-2xl h-96" />
        <div className="space-y-4">{[...Array(6)].map((_, i) => <div key={i} className="bg-gray-200 rounded h-8" />)}</div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="text-center py-24 text-gray-400">
      <div className="text-6xl mb-4">😕</div>
      <p>Product not found</p>
      <Link to="/products" className="text-primary mt-4 inline-block hover:underline">Browse Products</Link>
    </div>
  );

  const handleAddToCart = () => {
    if (!token) return navigate("/login");
    dispatch(addToCart({ productId: product._id, quantity: qty }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link to={`/category/${product.category?.slug}`} className="hover:text-primary">{product.category?.name}</Link>
        <span>/</span>
        <span className="text-gray-800">{product.name}</span>
      </div>

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary mb-6 transition">
        <FiArrowLeft size={16} /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div>
          <div className="card rounded-2xl overflow-hidden h-80 md:h-96 flex items-center justify-center bg-gray-50 mb-3">
            {product.images?.[activeImg] ? (
              <img src={product.images[activeImg]} alt={product.name} className="h-full w-full object-contain p-6" />
            ) : (
              <span className="text-8xl">📦</span>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-16 h-16 rounded-xl border-2 overflow-hidden ${activeImg === i ? "border-primary" : "border-gray-200"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <span className="text-primary text-sm font-medium">{product.category?.name}</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-1 mb-2">{product.name}</h1>
          {product.unit && <p className="text-gray-400 text-sm mb-3">{product.unit}</p>}

          {/* Rating */}
          {product.rating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded text-sm font-semibold">
                <FiStar size={12} className="fill-current" /> {product.rating.toFixed(1)}
              </div>
              <span className="text-sm text-gray-400">({product.numReviews} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-1">
            <span className="text-3xl font-extrabold text-primary">₹{product.price}</span>
            {product.mrp > product.price && (
              <span className="text-lg text-gray-400 line-through">₹{product.mrp}</span>
            )}
            {product.discount > 0 && <span className="badge-discount text-sm">{product.discount}% OFF</span>}
          </div>
          {product.mrp > product.price && (
            <p className="text-sm text-green-600 font-medium mb-4">You save ₹{product.mrp - product.price}</p>
          )}

          {/* Stock */}
          <div className={`inline-flex items-center gap-1.5 text-sm font-medium mb-5 px-3 py-1 rounded-full ${product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? "bg-green-500" : "bg-red-500"}`}></span>
            {product.stock > 10 ? "In Stock" : product.stock > 0 ? `Only ${product.stock} left` : "Out of Stock"}
          </div>

          {/* Quantity + Add to Cart */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2.5 hover:bg-gray-100 transition"><FiMinus size={16} /></button>
                <span className="px-4 py-2.5 font-semibold text-sm border-x border-gray-300">{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-3 py-2.5 hover:bg-gray-100 transition"><FiPlus size={16} /></button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 btn-primary flex items-center justify-center gap-2 py-3">
                <FiShoppingCart size={18} /> Add to Cart
              </button>
              <button className="w-12 h-12 border-2 border-gray-200 rounded-xl flex items-center justify-center hover:border-red-400 hover:text-red-400 transition">
                <FiHeart size={18} />
              </button>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: <FiTruck />, text: "Free Delivery above ₹500" },
              { icon: <FiRefreshCw />, text: "7 Day Returns" },
              { icon: <FiShield />, text: "100% Genuine" },
            ].map((f, i) => (
              <div key={i} className="bg-green-50 rounded-xl p-3 text-center">
                <div className="text-primary flex justify-center mb-1">{f.icon}</div>
                <p className="text-xs text-gray-600">{f.text}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          {product.description && (
            <div className="border-t pt-4">
              <h3 className="font-semibold text-gray-800 mb-2">Product Description</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
