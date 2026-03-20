import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { sendOtp, clearError } from "../features/auth/authSlice";
import toast from "react-hot-toast";

export default function Login() {
  const [phone, setPhone] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, otpSent } = useSelector((s) => s.auth);

  useEffect(() => {
    if (otpSent) { toast.success("OTP sent!"); navigate("/verify-otp", { state: { phone } }); }
  }, [otpSent]);

  useEffect(() => {
    if (error) { toast.error(error); dispatch(clearError()); }
  }, [error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phone.length !== 10) return toast.error("Enter valid 10-digit number");
    dispatch(sendOtp(phone));
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-4">
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-4xl w-full">
        {/* Illustration left side */}
        <div className="flex-1 hidden md:flex items-center justify-center">
          <div className="relative w-80 h-80">
            {/* Phone mockup */}
            <div className="absolute inset-0 bg-gray-100 rounded-full opacity-50"></div>
            <div className="relative z-10 flex items-center justify-center h-full">
              <div className="bg-gray-800 rounded-3xl w-40 h-64 flex items-center justify-center shadow-2xl">
                <div className="bg-white rounded-2xl w-32 h-56 p-3 flex flex-col gap-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-white text-xs">👤</span>
                  </div>
                  {[80, 60, 70, 50, 65].map((w, i) => (
                    <div key={i} className={`h-2 bg-green-${i % 2 === 0 ? "500" : "200"} rounded`} style={{ width: `${w}%` }}></div>
                  ))}
                </div>
              </div>
            </div>
            {/* Decorative gears */}
            <div className="absolute top-4 left-4 text-gray-300 text-4xl">⚙</div>
            <div className="absolute top-8 left-12 text-gray-200 text-2xl">⚙</div>
            {/* Green plant */}
            <div className="absolute bottom-8 left-6 text-4xl">🌿</div>
            <div className="absolute bottom-4 left-14 text-2xl">🌱</div>
          </div>
        </div>

        {/* Form right side */}
        <div className="flex-1 w-full max-w-sm">
          <h1 className="text-2xl font-bold text-primary mb-1">Sign Up/Login</h1>
          <p className="text-gray-500 text-sm mb-6 uppercase tracking-wide">LOGIN TO CONTINUE</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mobile Number:</label>
              <div className="flex">
                <span className="flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-sm text-gray-600">+91</span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter Mobile Number"
                  className="flex-1 border border-gray-300 rounded-r-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-400 hover:bg-primary disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-all duration-200 text-sm"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>

          <p className="text-xs text-gray-400 mt-4 text-center">
            By continuing, you agree to our{" "}
            <span className="text-primary cursor-pointer">Terms of Service</span> &{" "}
            <span className="text-primary cursor-pointer">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}
