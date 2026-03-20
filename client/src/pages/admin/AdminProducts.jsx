import { useEffect, useState } from "react";
import API from "../../api/axiosInstance";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

const EMPTY_FORM = { name: "", description: "", price: "", mrp: "", stock: "", unit: "piece", category: "", images: "", brand: "", isTrending: false, isFeatured: false };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const headers = { Authorization: `Bearer ${localStorage.getItem("adminToken")}` };

  const load = async () => {
    setLoading(true);
    const [pRes, cRes] = await Promise.all([API.get("/products?limit=100"), API.get("/categories")]);
    setProducts(pRes.data.products);
    setCategories(cRes.data.categories);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setModal(true); };
  const openEdit = (p) => {
    setForm({ ...p, category: p.category?._id || "", images: p.images?.join(", ") || "" });
    setEditId(p._id);
    setModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, images: form.images ? form.images.split(",").map((s) => s.trim()) : [] };
    try {
      if (editId) { await API.put(`/products/${editId}`, payload, { headers }); toast.success("Product updated"); }
      else { await API.post("/products", payload, { headers }); toast.success("Product created"); }
      setModal(false);
      load();
    } catch (err) { toast.error(err.response?.data?.message || "Error"); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await API.delete(`/products/${id}`, { headers });
    toast.success("Deleted");
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><FiPlus /> Add Product</button>
      </div>

      {loading ? <div className="animate-pulse bg-gray-200 rounded-xl h-64" /> : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase">
                {["Product", "Category", "Price", "MRP", "Stock", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                        {p.images?.[0] ? <img src={p.images[0]} className="w-full h-full object-cover" /> : <span>📦</span>}
                      </div>
                      <span className="font-medium text-gray-800 line-clamp-1">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.category?.name || "—"}</td>
                  <td className="px-4 py-3 font-semibold text-primary">₹{p.price}</td>
                  <td className="px-4 py-3 text-gray-400 line-through text-xs">₹{p.mrp}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.stock > 10 ? "bg-green-100 text-green-700" : p.stock > 0 ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"}`}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 text-gray-500 hover:text-primary hover:bg-green-50 rounded transition"><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDelete(p._id)} className="p-1.5 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded transition"><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && <p className="text-center text-gray-400 py-12">No products yet</p>}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-bold text-lg">{editId ? "Edit Product" : "Add Product"}</h2>
              <button onClick={() => setModal(false)}><FiX size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              {[
                { label: "Product Name", key: "name", required: true },
                { label: "Brand", key: "brand" },
                { label: "Unit (e.g. 500g, 1kg)", key: "unit" },
                { label: "Image URLs (comma separated)", key: "images" },
              ].map(({ label, key, required }) => (
                <div key={key}>
                  <label className="text-xs font-semibold text-gray-600 block mb-1">{label}</label>
                  <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="input-field" required={required} />
                </div>
              ))}
              <div className="grid grid-cols-3 gap-3">
                {[{ label: "Price ₹", key: "price" }, { label: "MRP ₹", key: "mrp" }, { label: "Stock", key: "stock" }].map(({ label, key }) => (
                  <div key={key}>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">{label}</label>
                    <input type="number" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="input-field" required />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" required>
                  <option value="">Select Category</option>
                  {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="input-field resize-none" />
              </div>
              <div className="flex gap-6">
                {[{ key: "isTrending", label: "Trending" }, { key: "isFeatured", label: "Featured" }].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} className="accent-primary w-4 h-4" />
                    {label}
                  </label>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)} className="btn-outline flex-1">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : editId ? "Update" : "Create"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
