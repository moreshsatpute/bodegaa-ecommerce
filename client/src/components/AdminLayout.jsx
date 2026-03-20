import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiGrid, FiPackage, FiList, FiShoppingBag, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import { adminLogout } from "../features/auth/authSlice";

const navItems = [
  { to: "/admin/dashboard", icon: <FiGrid />, label: "Dashboard" },
  { to: "/admin/products", icon: <FiPackage />, label: "Products" },
  { to: "/admin/categories", icon: <FiList />, label: "Categories" },
  { to: "/admin/orders", icon: <FiShoppingBag />, label: "Orders" },
];

export default function AdminLayout() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { admin } = useSelector((s) => s.auth);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} bg-primary text-white flex flex-col transition-all duration-300 flex-shrink-0`}>
        <div className="flex items-center justify-between px-4 py-5 border-b border-green-700">
          {sidebarOpen && <span className="font-extrabold text-xl">Bodegaa Admin</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white hover:text-green-200 transition">
            {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
        <nav className="flex-1 py-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className={`flex items-center gap-3 px-4 py-3 transition font-medium text-sm ${pathname === item.to ? "bg-white/20 border-r-4 border-white" : "hover:bg-white/10"}`}>
              <span className="text-lg">{item.icon}</span>
              {sidebarOpen && item.label}
            </Link>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-green-700">
          {sidebarOpen && <p className="text-xs text-green-200 mb-2">{admin?.name || "Admin"}</p>}
          <button onClick={() => { dispatch(adminLogout()); navigate("/admin/login"); }} className="flex items-center gap-2 text-sm text-green-200 hover:text-white transition">
            <FiLogOut /> {sidebarOpen && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6"><Outlet /></div>
      </main>
    </div>
  );
}
