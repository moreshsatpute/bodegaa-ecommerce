import { useEffect, useState } from "react";
import API from "../../api/axiosInstance";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

const EMPTY = { name: "", image: "", description: "", sortOrder: 0 };

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const headers = { Authorization: `Bearer ${localStorage.getItem("adminToken")}` };

  const load = async () => {
    setLoading(true);
    const { data } = await API.get("/categories");
    setCategories(data.categories);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(EMPTY); setEditId(null); setModal(true); };
  const openEdit = (c) => { setForm({ name: c.name, image: c.image, description: c.description, sortOrder: c.sortOrder }); setEditId(c._id); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) { await API.put(`/categories/${editId}`, form, { headers }); toast.success("Updated!"); }
      else { await API.post("/categories", form, { headers }); toast.success("Created!"); }
      setModal(false);
      load();
    } catch (err) { toast.error(err.response?.data?.message || "Error"); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this category?")) return;
    await API.delete(`/categories/${id}`, { headers });
    toast.success("Deleted");
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><FiPlus /> Add Category</button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-32" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {categories.map((c) => (
            <div key={c._id} className="card p-4 flex flex-col items-center text-center relative group">
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                <button onClick={() => openEdit(c)} className="p-1.5 bg-white rounded-lg shadow text-gray-500 hover:text-primary"><FiEdit2 size={13} /></button>
                <button onClick={() => handleDelete(c._id)} className="p-1.5 bg-white rounded-lg shadow text-gray-500 hover:text-red-500"><FiTrash2 size={13} /></button>
              </div>
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-3 overflow-hidden">
                {c.image ? <img src={c.image} alt={c.name} className="w-12 h-12 object-cover rounded-full" /> : <span className="text-3xl">🛍️</span>}
              </div>
              <p className="font-semibold text-gray-800 text-sm">{c.name}</p>
              <p className="text-xs text-gray-400 mt-1">{c.description || "No description"}</p>
            </div>
          ))}
          {categories.length === 0 && <p className="col-span-4 text-center text-gray-400 py-12">No categories yet</p>}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-bold text-lg">{editId ? "Edit Category" : "Add Category"}</h2>
              <button onClick={() => setModal(false)}><FiX size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Category Name *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Image URL</label>
                <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input-field" placeholder="https://..." />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="input-field resize-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Sort Order</label>
                <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} className="input-field" />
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
