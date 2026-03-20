import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productSlice";
import { fetchCategories } from "../features/category/categorySlice";
import ProductCard from "../components/ProductCard";
import { FiFilter, FiChevronDown } from "react-icons/fi";

export default function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { items, loading, pagination } = useSelector((s) => s.products);
  const { items: categories } = useSelector((s) => s.categories);
  const [sort, setSort] = useState("createdAt");
  const [page, setPage] = useState(1);

  const search = searchParams.get("search") || "";
  const trending = searchParams.get("trending") || "";
  const featured = searchParams.get("featured") || "";
  const categoryFilter = searchParams.get("category") || "";

  useEffect(() => {
    dispatch(fetchCategories());
  }, []);

  useEffect(() => {
    const params = { page, limit: 12, sort };
    if (search) params.search = search;
    if (trending) params.trending = trending;
    if (featured) params.featured = featured;
    if (categoryFilter) params.category = categoryFilter;
    dispatch(fetchProducts(params));
  }, [search, sort, page, trending, featured, categoryFilter]);

  const setCategory = (id) => {
    setPage(1);
    if (id) setSearchParams({ category: id });
    else setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
      {/* Sidebar */}
      <aside className="hidden md:block w-56 flex-shrink-0">
        <div className="card p-4 sticky top-24">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2"><FiFilter size={16} /> Categories</h3>
          <ul className="space-y-1">
            <li>
              <button onClick={() => setCategory("")} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${!categoryFilter ? "bg-primary text-white font-medium" : "hover:bg-green-50 text-gray-700"}`}>All Products</button>
            </li>
            {categories.map((c) => (
              <li key={c._id}>
                <button onClick={() => setCategory(c._id)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${categoryFilter === c._id ? "bg-primary text-white font-medium" : "hover:bg-green-50 text-gray-700"}`}>{c.name}</button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Products */}
      <main className="flex-1">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              {search ? `Results for "${search}"` : trending ? "Trending Products" : featured ? "Best Deals" : "All Products"}
            </h1>
            <p className="text-sm text-gray-500">{pagination?.total || 0} products found</p>
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value); setPage(1); }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm pr-8 outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
            >
              <option value="createdAt">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Best Discount</option>
            </select>
            <FiChevronDown className="absolute right-2 top-3 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-72" />)}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-lg font-medium">No products found</p>
            <p className="text-sm">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}

        {/* Pagination */}
        {pagination?.pages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(pagination.pages)].map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)} className={`w-9 h-9 rounded-lg text-sm font-medium transition ${page === i + 1 ? "bg-primary text-white" : "bg-white border border-gray-300 hover:border-primary text-gray-700"}`}>{i + 1}</button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
