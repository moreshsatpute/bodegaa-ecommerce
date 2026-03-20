import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../features/category/categorySlice";
import { fetchProducts } from "../features/product/productSlice";
import ProductCard from "../components/ProductCard";
import { FiArrowRight, FiTruck, FiRefreshCw, FiTag } from "react-icons/fi";

const HERO_FEATURES = [
  { icon: <FiTag size={28} />, title: "Best Prices & Deals", desc: "Don't miss our daily amazing deals and prices" },
  { icon: <FiRefreshCw size={28} />, title: "Easy Returns", desc: "Hassle-free return policy within 7 days" },
  { icon: <FiTruck size={28} />, title: "Free Delivery", desc: "Free delivery on orders above ₹500" },
];

export default function Home() {
  const dispatch = useDispatch();
  const { items: categories } = useSelector((s) => s.categories);
  const { items: products, loading } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts({ trending: "true", limit: 8 }));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-14 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Best in Quality</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Fresh Groceries &<br /><span className="text-primary">Daily Essentials</span>
            </h1>
            <p className="text-gray-500 mb-6 max-w-md">Your one-stop destination for fresh produce, quality groceries, and everyday essentials delivered to your door.</p>
            <div className="flex gap-3">
              <Link to="/products" className="btn-primary flex items-center gap-2">Shop Now <FiArrowRight /></Link>
              <Link to="/products?featured=true" className="btn-outline">View Deals</Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="w-72 h-64 md:w-96 md:h-80 bg-gradient-to-br from-green-100 to-green-200 rounded-3xl flex items-center justify-center shadow-inner">
              <span className="text-8xl">🛒</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Categories */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Shop by Categories</h2>
            <p className="text-gray-500 text-sm mt-1">Your One-Stop Destination for Every Category</p>
          </div>
          <Link to="/products" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">View All <FiArrowRight size={14} /></Link>
        </div>
        {categories.length === 0 ? (
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 rounded-2xl h-28"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link key={cat._id} to={`/category/${cat.slug}`} className="group card flex flex-col items-center p-4 hover:border-primary hover:border transition-all">
                <div className="w-16 h-16 rounded-full bg-green-50 group-hover:bg-green-100 flex items-center justify-center mb-3 transition overflow-hidden">
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="w-12 h-12 object-cover rounded-full" />
                  ) : (
                    <span className="text-3xl">🛍️</span>
                  )}
                </div>
                <p className="text-xs font-semibold text-gray-700 text-center group-hover:text-primary transition">{cat.name}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 py-6 pb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Trending Products</h2>
            <p className="text-gray-500 text-sm mt-1">Most popular products this week</p>
          </div>
          <Link to="/products?trending=true" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">View All <FiArrowRight size={14} /></Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-72"></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">📦</div>
            <p>No products yet. Add some from the admin panel!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>

      {/* App Download Banner */}
      <section className="bg-primary text-white py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-4xl">📱</div>
          <div>
            <h3 className="text-xl font-bold mb-1">Shop Faster With Bodegaa App</h3>
            <p className="text-green-200 text-sm">Available on both iOS & Android</p>
          </div>
          <div className="flex gap-3">
            <a href="https://apps.apple.com/in/app/bodegaa/id6754384209" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-xl transition">
              <span className="text-xl">🍎</span> <div><p className="text-[9px] text-green-200">Download on the</p><p className="text-sm font-semibold">App Store</p></div>
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.bodegaa" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-xl transition">
              <span className="text-xl">▶</span> <div><p className="text-[9px] text-green-200">Get it on</p><p className="text-sm font-semibold">Google Play</p></div>
            </a>
          </div>
        </div>
      </section>

      {/* Features row */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HERO_FEATURES.map((f, i) => (
            <div key={i} className="card p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-primary flex-shrink-0">{f.icon}</div>
              <div><h4 className="font-semibold text-gray-800">{f.title}</h4><p className="text-sm text-gray-500 mt-1">{f.desc}</p></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
