import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axiosInstance";

export const sendOtp = createAsyncThunk(
  "auth/sendOtp",
  async (phone, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/auth/send-otp", { phone });
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to send OTP",
      );
    }
  },
);

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async ({ phone, otp }, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/auth/verify-otp", { phone, otp });
      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Invalid OTP");
    }
  },
);

export const adminLogin = createAsyncThunk(
  "auth/adminLogin",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/admin/login", { email, password });
      if (data.token) {
        localStorage.setItem("adminToken", data.token);
        localStorage.setItem("admin", JSON.stringify(data.admin));
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  },
);

export const fetchMe = createAsyncThunk(
  "auth/fetchMe",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get("/auth/me");
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

const getUserFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};
const getAdminFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem("admin"));
  } catch {
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: getUserFromStorage(),
    admin: getAdminFromStorage(),
    token: localStorage.getItem("token"),
    adminToken: localStorage.getItem("adminToken"),
    loading: false,
    otpSent: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.otpSent = false;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    adminLogout(state) {
      state.admin = null;
      state.adminToken = null;
      localStorage.removeItem("adminToken");
      localStorage.removeItem("admin");
    },
    clearError(state) {
      state.error = null;
    },
    resetOtp(state) {
      state.otpSent = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOtp.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      // .addCase(sendOtp.fulfilled, (s) => { s.loading = false; s.otpSent = true; })
      .addCase(sendOtp.fulfilled, (s, a) => {
        s.loading = false;
        s.otpSent = true;
        s.devOtp = a.payload.devOtp || null;
      })
      .addCase(sendOtp.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(verifyOtp.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(verifyOtp.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload.user;
        s.token = a.payload.token;
      })
      .addCase(verifyOtp.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(adminLogin.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(adminLogin.fulfilled, (s, a) => {
        s.loading = false;
        s.admin = a.payload.admin;
        s.adminToken = a.payload.token;
      })
      .addCase(adminLogin.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(fetchMe.fulfilled, (s, a) => {
        s.user = a.payload.user;
      });
  },
});

export const { logout, adminLogout, clearError, resetOtp } = authSlice.actions;
export default authSlice.reducer;
