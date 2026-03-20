import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FiSearch, FiHeart, FiShoppingCart, FiBell, FiUser, FiChevronDown, FiLogOut, FiPackage, FiMapPin } from "react-icons/fi";
import { logout } from "../features/auth/authSlice";
import { fetchCategories } from "../features/category/categorySlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((s) => s.auth);
  const { items } = useSelector((s) => s.cart);
  const { items: categories } = useSelector((s) => s.categories);
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCatDropdown, setShowCatDropdown] = useState(false);
  const dropRef = useRef();

  useEffect(() => {
    dispatch(fetchCategories());
  }, []);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setShowDropdown(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${search}`);
  };

  const cartCount = items.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = items.reduce((s, i) => s + (i.product?.price || 0) * i.quantity, 0);

  return (
    <header className="bg-primary sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <div className="flex flex-col leading-none">
            <span className="text-white font-extrabold text-2xl tracking-wide">Bodegaa</span>
            <span className="text-green-200 text-[10px] font-medium tracking-widest uppercase">Best in Quality</span>
          </div>
        </Link>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex-1 flex max-w-2xl">
          <div className="relative flex items-center w-full">
            <button
              type="button"
              onClick={() => setShowCatDropdown(!showCatDropdown)}
              className="flex items-center gap-1 bg-white/10 text-white text-sm px-3 py-2.5 rounded-l-lg border-r border-white/20 whitespace-nowrap hover:bg-white/20 transition"
            >
              All Categories <FiChevronDown size={14} />
            </button>
            {showCatDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl z-50 w-52 py-2">
                <Link to="/products" className="block px-4 py-2 text-sm hover:bg-green-50 text-gray-700" onClick={() => setShowCatDropdown(false)}>All Products</Link>
                {categories.map((c) => (
                  <Link key={c._id} to={`/category/${c.slug}`} className="block px-4 py-2 text-sm hover:bg-green-50 text-gray-700" onClick={() => setShowCatDropdown(false)}>
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for items..."
              className="flex-1 px-4 py-2.5 text-sm outline-none text-gray-800"
            />
            <button type="submit" className="bg-white px-4 py-2.5 rounded-r-lg text-primary hover:bg-gray-100 transition">
              <FiSearch size={18} />
            </button>
          </div>
        </form>

        {/* Right icons */}
        <div className="flex items-center gap-1 ml-auto">
          <button className="flex flex-col items-center text-white/90 hover:text-white px-3 py-1 transition">
            <FiHeart size={20} />
            <span className="text-[10px] mt-0.5">Wishlist</span>
          </button>

          <button className="flex flex-col items-center text-white/90 hover:text-white px-3 py-1 transition">
            <FiBell size={20} />
            <span className="text-[10px] mt-0.5">Notifications</span>
          </button>

          <Link to={token ? "/cart" : "/login"} className="flex flex-col items-center text-white/90 hover:text-white px-3 py-1 transition">
            <div className="relative">
              <FiShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">{cartCount}</span>
              )}
            </div>
            <span className="text-[10px] mt-0.5">Cart ₹{cartTotal}</span>
          </Link>

          {/* User menu */}
          <div className="relative" ref={dropRef}>
            <button onClick={() => setShowDropdown(!showDropdown)} className="flex flex-col items-center text-white/90 hover:text-white px-3 py-1 transition">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <FiUser size={16} />
              </div>
              <span className="text-[10px] mt-0.5">{user ? (user.name || "User") : "Login"}</span>
            </button>
            {showDropdown && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl w-48 py-2 z-50 border border-gray-100">
                {token ? (
                  <>
                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 hover:bg-green-50 text-sm text-gray-700" onClick={() => setShowDropdown(false)}><FiUser size={14} /> Account Info</Link>
                    <Link to="/profile?tab=orders" className="flex items-center gap-2 px-4 py-2.5 hover:bg-green-50 text-sm text-gray-700" onClick={() => setShowDropdown(false)}><FiPackage size={14} /> My Orders</Link>
                    <Link to="/profile?tab=address" className="flex items-center gap-2 px-4 py-2.5 hover:bg-green-50 text-sm text-gray-700" onClick={() => setShowDropdown(false)}><FiMapPin size={14} /> My Address</Link>
                    <hr className="my-1" />
                    <button onClick={() => { dispatch(logout()); setShowDropdown(false); navigate("/"); }} className="flex items-center gap-2 px-4 py-2.5 hover:bg-red-50 text-sm text-red-600 w-full"><FiLogOut size={14} /> Logout</button>
                  </>
                ) : (
                  <Link to="/login" className="flex items-center gap-2 px-4 py-2.5 hover:bg-green-50 text-sm text-gray-700" onClick={() => setShowDropdown(false)}><FiUser size={14} /> Login / Sign Up</Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
