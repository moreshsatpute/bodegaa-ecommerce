import { useEffect, useState } from "react";
import API from "../../api/axiosInstance";
import { FiUsers, FiPackage, FiShoppingBag, FiList, FiDollarSign } from "react-icons/fi";

const STATUS_COLORS = {
  Placed: "bg-blue-100 text-blue-700",
  Confirmed: "bg-indigo-100 text-indigo-700",
  Packed: "bg-yellow-100 text-yellow-700",
  Shipped: "bg-orange-100 text-orange-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-600",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const { data } = await API.get("/admin/dashboard", { headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` } });
        setStats(data.stats);
        setRecentOrders(data.recentOrders);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    loadStats();
  }, []);

  const statCards = stats ? [
    { label: "Total Users", value: stats.totalUsers, icon: <FiUsers size={22} />, color: "bg-blue-500" },
    { label: "Total Products", value: stats.totalProducts, icon: <FiPackage size={22} />, color: "bg-primary" },
    { label: "Total Orders", value: stats.totalOrders, icon: <FiShoppingBag size={22} />, color: "bg-orange-500" },
    { label: "Categories", value: stats.totalCategories, icon: <FiList size={22} />, color: "bg-purple-500" },
    { label: "Total Revenue", value: `₹${stats.revenue?.toLocaleString() || 0}`, icon: <FiDollarSign size={22} />, color: "bg-green-500" },
  ] : [];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[...Array(5)].map((_, i) => <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-28" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {statCards.map((s) => (
            <div key={s.label} className="card p-4 flex items-center gap-3">
              <div className={`${s.color} text-white w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>{s.icon}</div>
              <div>
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className="text-xl font-bold text-gray-900">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recent Orders */}
      <div className="card p-5">
        <h2 className="font-bold text-gray-800 text-lg mb-4">Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">No orders yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 uppercase border-b">
                  {["Order ID", "Customer", "Phone", "Amount", "Status", "Date"].map((h) => (
                    <th key={h} className="pb-3 pr-4 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((o) => (
                  <tr key={o._id} className="hover:bg-gray-50">
                    <td className="py-3 pr-4 font-medium text-primary">#{o.orderId}</td>
                    <td className="py-3 pr-4 text-gray-700">{o.user?.name || "—"}</td>
                    <td className="py-3 pr-4 text-gray-500">{o.user?.phone}</td>
                    <td className="py-3 pr-4 font-semibold">₹{o.totalAmount}</td>
                    <td className="py-3 pr-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[o.orderStatus] || "bg-gray-100 text-gray-600"}`}>{o.orderStatus}</span>
                    </td>
                    <td className="py-3 text-gray-400 text-xs">{new Date(o.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
