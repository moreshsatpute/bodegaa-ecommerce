import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  verifyOtp,
  sendOtp,
  clearError,
  resetOtp,
} from "../features/auth/authSlice";
import toast from "react-hot-toast";

export default function OtpVerify() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const refs = useRef([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const phone = state?.phone || "";
  const { loading, error, user } = useSelector((s) => s.auth);

  useEffect(() => {
    if (!phone) navigate("/login");
  }, []);

  useEffect(() => {
    if (user) {
      toast.success("Login successful!");
      navigate("/");
    }
  }, [user]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error]);

  useEffect(() => {
    if (timer <= 0) return;
    const t = setTimeout(() => setTimer((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const handleChange = (val, idx) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[idx] = val.slice(-1);
    setOtp(newOtp);
    if (val && idx < 5) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0)
      refs.current[idx - 1]?.focus();
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(""));
      refs.current[5]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length !== 6) return toast.error("Enter all 6 digits");
    dispatch(verifyOtp({ phone, otp: code }));
  };

  const handleResend = () => {
    dispatch(resetOtp());
    dispatch(sendOtp(phone));
    setOtp(["", "", "", "", "", ""]);
    setTimer(30);
    toast.success("OTP resent!");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md text-center">
        <div className="text-6xl mb-6">📱</div>
        <h1 className="text-2xl font-bold text-primary mb-2">
          OTP Verification
        </h1>
        <p className="text-gray-500 text-sm mb-2">
          We've sent a 6-digit OTP to
        </p>
        <p className="text-gray-800 font-bold text-lg mb-8">+91 {phone}</p>
        <div className="bg-blue-50 border border-blue-300 rounded-xl px-5 py-3 mb-6 text-sm text-blue-800">
          ℹ️ <strong>Note:</strong> Twilio SMS service requires a paid plan for
          sending OTP to any number. Currently running in{" "}
          <strong>development mode</strong> — OTP is displayed in the server
          console. In <strong>production</strong>, real SMS will be delivered to
          your phone automatically. 🚀
          <hr className="my-2 border-blue-200" />
          📟{" "}
          <strong>
            Check OTP for +91 {phone} in the backend server console (terminal).
          </strong>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-3 mb-8" onPaste={handlePaste}>
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (refs.current[idx] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`w-12 h-14 text-center text-xl font-bold border-2 rounded-xl outline-none transition-all ${
                  digit
                    ? "border-primary bg-green-50 text-primary"
                    : "border-gray-300 focus:border-primary"
                }`}
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading || otp.join("").length !== 6}
            className="w-full bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition text-base"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <div className="mt-6">
          {timer > 0 ? (
            <p className="text-gray-500 text-sm">
              Resend OTP in{" "}
              <span className="font-bold text-primary">{timer}s</span>
            </p>
          ) : (
            <button
              onClick={handleResend}
              className="text-primary font-semibold text-sm hover:underline"
            >
              Resend OTP
            </button>
          )}
        </div>

        <button
          onClick={() => navigate("/login")}
          className="mt-4 text-gray-400 text-sm hover:text-gray-600 transition"
        >
          ← Change Number
        </button>
      </div>
    </div>
  );
}
