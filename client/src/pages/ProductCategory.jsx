import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productSlice";
import { fetchCategories } from "../features/category/categorySlice";
import ProductCard from "../components/ProductCard";
import API from "../api/axiosInstance";
import { useState } from "react";

export default function ProductCategory() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.products);
  const { items: categories } = useSelector((s) => s.categories);
  const [category, setCategory] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, []);

  useEffect(() => {
    const loadCategory = async () => {
      try {
        const { data } = await API.get(`/categories/${slug}`);
        setCategory(data.category);
        dispatch(fetchProducts({ category: data.category._id, limit: 20 }));
      } catch {
        setCategory(null);
      }
    };
    loadCategory();
  }, [slug]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">{category?.name || slug}</span>
      </div>

      {/* Category Header */}
      {category && (
        <div className="bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 mb-8 flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-white shadow flex items-center justify-center overflow-hidden flex-shrink-0">
            {category.image ? <img src={category.image} alt={category.name} className="w-16 h-16 object-cover" /> : <span className="text-4xl">🛍️</span>}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
            {category.description && <p className="text-gray-500 text-sm mt-1">{category.description}</p>}
            <p className="text-primary text-sm font-medium mt-2">{items.length} Products Available</p>
          </div>
        </div>
      )}

      {/* Other Categories */}
      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((c) => (
          <Link key={c._id} to={`/category/${c.slug}`} className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${c.slug === slug ? "bg-primary text-white border-primary" : "border-gray-300 text-gray-600 hover:border-primary hover:text-primary"}`}>
            {c.name}
          </Link>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-72" />)}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-lg font-medium">No products in this category yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
