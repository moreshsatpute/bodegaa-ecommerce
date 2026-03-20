import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { adminLogin, clearError } from "../../features/auth/authSlice";
import toast from "react-hot-toast";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, adminToken } = useSelector((s) => s.auth);

  useEffect(() => {
    if (adminToken) navigate("/admin/dashboard");
  }, [adminToken]);

  useEffect(() => {
    if (error) { toast.error(error); dispatch(clearError()); }
  }, [error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(adminLogin({ email, password }));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <span className="text-white font-extrabold text-2xl">B</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Bodegaa Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to your admin panel</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-8 space-y-5">
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1.5">Email Address</label>
            <div className="relative">
              <FiMail className="absolute left-3 top-3.5 text-gray-400" size={16} />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@bodegaa.in" className="input-field pl-10" required />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1.5">Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-3.5 text-gray-400" size={16} />
              <input type={showPwd ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="input-field pl-10 pr-10" required />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600">
                {showPwd ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-4">
          Default: admin@bodegaa.in / Admin@123 (after seeding)
        </p>
      </div>
    </div>
  );
}
