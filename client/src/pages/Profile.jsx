import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import API from "../api/axiosInstance";
import toast from "react-hot-toast";
import { FiUser, FiPackage, FiMapPin, FiBell, FiLogOut, FiEdit2, FiArrowLeft } from "react-icons/fi";

export default function Profile() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "account";
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [orders, setOrders] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (tab === "orders") {
      API.get("/orders/my-orders").then(({ data }) => setOrders(data.orders)).catch(() => {});
    }
  }, [tab]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put("/auth/update-profile", { name, email });
      toast.success("Profile updated!");
    } catch { toast.error("Failed to update"); }
    setSaving(false);
  };

  const tabs = [
    { key: "account", icon: <FiUser />, label: "Account Info" },
    { key: "orders", icon: <FiPackage />, label: "My Orders" },
    { key: "address", icon: <FiMapPin />, label: "My Address" },
    { key: "notifications", icon: <FiBell />, label: "Notifications" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary mb-6 transition">
        <FiArrowLeft size={16} /> Back
      </button>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0">
          <div className="card p-2">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => navigate(`/profile?tab=${t.key}`)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${tab === t.key ? "bg-primary text-white" : "text-gray-700 hover:bg-green-50"}`}>
                {t.icon} {t.label}
              </button>
            ))}
            <hr className="my-2" />
            <button onClick={() => { dispatch(logout()); navigate("/"); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition">
              <FiLogOut /> Logout
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1">
          {tab === "account" && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Account Info</h2>
                <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 py-2 text-sm">
                  <FiEdit2 size={14} /> {saving ? "Saving..." : "Edit Profile"}
                </button>
              </div>

              {/* Avatar */}
              <div className="bg-gray-50 rounded-2xl p-6 flex justify-center mb-6">
                <div className="w-24 h-24 bg-gray-200 rounded-2xl flex items-center justify-center text-4xl">
                  {user?.avatar ? <img src={user.avatar} className="w-full h-full rounded-2xl object-cover" alt="" /> : "👤"}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Name <span className="text-red-500">*</span></label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Email Address <span className="text-red-500">*</span></label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="your@email.com" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone Number <span className="text-red-500">*</span></label>
                  <input value={`+91${user?.phone}`} readOnly className="input-field bg-gray-50 cursor-not-allowed text-gray-500" />
                  <p className="text-xs text-gray-400 mt-1">Phone number cannot be changed</p>
                </div>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">My Orders</h2>
              {orders.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <FiPackage size={48} className="mx-auto mb-3 opacity-40" />
                  <p>No orders placed yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order._id} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-semibold text-gray-800">#{order.orderId}</p>
                          <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          order.orderStatus === "Delivered" ? "bg-green-100 text-green-700" :
                          order.orderStatus === "Cancelled" ? "bg-red-100 text-red-600" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>{order.orderStatus}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {order.items.length} item{order.items.length > 1 ? "s" : ""} · 
                        <span className="font-semibold text-gray-800"> ₹{order.totalAmount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {(tab === "address" || tab === "notifications") && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">{tab === "address" ? "My Address" : "Notifications"}</h2>
              <div className="text-center py-12 text-gray-400">
                <div className="text-5xl mb-3">{tab === "address" ? "📍" : "🔔"}</div>
                <p>Coming soon!</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
