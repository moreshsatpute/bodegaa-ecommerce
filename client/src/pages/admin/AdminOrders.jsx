import { useEffect, useState } from "react";
import API from "../../api/axiosInstance";
import toast from "react-hot-toast";
import { FiChevronDown } from "react-icons/fi";

const STATUS_COLORS = {
  Placed: "bg-blue-100 text-blue-700",
  Confirmed: "bg-indigo-100 text-indigo-700",
  Packed: "bg-yellow-100 text-yellow-700",
  Shipped: "bg-orange-100 text-orange-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-600",
};

const STATUSES = ["Placed", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const headers = { Authorization: `Bearer ${localStorage.getItem("adminToken")}` };

  useEffect(() => {
    const load = async () => {
      const { data } = await API.get("/admin/orders", { headers });
      setOrders(data.orders);
      setLoading(false);
    };
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/admin/orders/${id}`, { orderStatus: status }, { headers });
      setOrders((prev) => prev.map((o) => o._id === id ? { ...o, orderStatus: status } : o));
      toast.success("Status updated!");
    } catch { toast.error("Failed to update"); }
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.orderStatus === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-500">Filter:</span>
          <div className="relative">
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer">
              <option value="all">All Orders</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <FiChevronDown className="absolute right-2 top-3 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-20" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card py-16 text-center text-gray-400">No orders found</div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase">
                {["Order ID", "Customer", "Items", "Total", "Payment", "Status", "Date", "Update"].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((o) => (
                <tr key={o._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold text-primary">#{o.orderId}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-800">{o.user?.name || "—"}</p>
                    <p className="text-xs text-gray-400">{o.user?.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{o.items?.length} items</td>
                  <td className="px-4 py-3 font-bold text-gray-800">₹{o.totalAmount}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${o.paymentMethod === "Online" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>{o.paymentMethod}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[o.orderStatus] || "bg-gray-100 text-gray-600"}`}>{o.orderStatus}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <select
                      value={o.orderStatus}
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                      className="text-xs border border-gray-300 rounded-lg px-2 py-1.5 outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
