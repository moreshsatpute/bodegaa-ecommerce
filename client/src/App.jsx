import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import OtpVerify from "./pages/OtpVerify";
import ProductListing from "./pages/ProductListing";
import ProductCategory from "./pages/ProductCategory";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminOrders from "./pages/admin/AdminOrders";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import AdminLayout from "./components/AdminLayout";

export default function App() {
  const { user } = useSelector((s) => s.auth);

  return (
    <Routes>
      {/* Public User Routes */}
      <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
      <Route path="/login" element={user ? <Navigate to="/" /> : <><Navbar /><Login /><Footer /></>} />
      <Route path="/verify-otp" element={user ? <Navigate to="/" /> : <><Navbar /><OtpVerify /><Footer /></>} />
      <Route path="/products" element={<><Navbar /><ProductListing /><Footer /></>} />
      <Route path="/category/:slug" element={<><Navbar /><ProductCategory /><Footer /></>} />
      <Route path="/product/:id" element={<><Navbar /><ProductDetail /><Footer /></>} />

      {/* Protected User Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/cart" element={<><Navbar /><Cart /><Footer /></>} />
        <Route path="/profile" element={<><Navbar /><Profile /><Footer /></>} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
