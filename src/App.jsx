import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";

// Auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// User
import Shop from "./pages/user/Shop/Shop";
import ProductDetail from "./pages/user/Shop/ProductDetail";
import Cart from "./pages/user/Cart/Cart";
import Checkout from "./pages/user/Checkout/Checkout";
import MyOrders from "./pages/user/Orders/MyOrders";
import OrderTracking from "./pages/user/Orders/OrderTracking";
import UserProfile from "./pages/user/Profile/UserProfile";
import UserDashboard from "./pages/user/Dashboard/UserDashboard";

// Staff
import StaffDashboard from "./pages/staff/Dashboard/StaffDashboard";
import StaffProducts from "./pages/staff/Products/StaffProducts";
import StaffOrders from "./pages/staff/Orders/StaffOrders";
import StaffProfile from "./pages/staff/Profile/StaffProfile";

// Admin
import AdminDashboard from "./pages/admin/Dashboard/AdminDashboard";
import AdminProducts from "./pages/admin/Products/AdminProducts";
import AdminOrders from "./pages/admin/Orders/AdminOrders";
import AdminCustomers from "./pages/admin/Customers/AdminCustomers";
import StaffManagement from "./pages/admin/Staff/StaffManagement";

// Layouts
import UserLayout from "./component/layout/UserLayout/UserLayout";
import StaffLayout from "./component/layout/StaffLayout/StaffLayout";
import AdminLayout from "./component/layout/AdminLayout/AdminLayout";
import AuthLayout from "./component/layout/AuthLayout/AuthLayout";

const ProtectedRoute = ({ allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
};

function App() {
  return (
    <Router>
      <CartProvider>
        <OrderProvider>
          <Routes>
            {/* AUTH */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
            </Route>

            {/* USER */}
            <Route element={<ProtectedRoute allowedRoles={['user', 'admin', 'staff']} />}>
              <Route element={<UserLayout />}>
                <Route path="/" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/orders" element={<MyOrders />} />
                <Route path="/orders/:id" element={<OrderTracking />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/dashboard" element={<UserDashboard />} />
              </Route>
            </Route>

            {/* STAFF */}
            <Route element={<ProtectedRoute allowedRoles={['staff', 'admin']} />}>
              <Route path="/staff" element={<StaffLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<StaffDashboard />} />
                <Route path="products" element={<StaffProducts />} />
                <Route path="orders" element={<StaffOrders />} />
                <Route path="profile" element={<StaffProfile />} />
              </Route>
            </Route>

            {/* ADMIN */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="staff" element={<StaffManagement />} />
              </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </OrderProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
