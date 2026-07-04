import { Navigate, Route, Routes } from "react-router-dom";
import AdminShell from "./components/admin/AdminShell";
import ProtectedRoute from "./components/ProtectedRoute";
import LegacyRedirect from "./components/LegacyRedirect";
import AboutPage from "./pages/AboutPage";
import ConnectedHomePage from "./pages/ConnectedHomePage";
import ConnectedProductDetailPage from "./pages/ConnectedProductDetailPage";
import ConnectedProductsPage from "./pages/ConnectedProductsPage";
import ContactPage from "./pages/ContactPage";
import WholesalePage from "./pages/WholesalePage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AccountPage from "./pages/customer/AccountPage";
import CartPage from "./pages/customer/CartPage";
import CheckoutPage from "./pages/customer/CheckoutPage";
import CustomerAuthPage from "./pages/customer/CustomerAuthPage";
import OrderDetailPage from "./pages/customer/OrderDetailPage";
import OrdersPage from "./pages/customer/OrdersPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ConnectedHomePage />} />
      <Route path="/index.html" element={<LegacyRedirect to="/" />} />

      <Route path="/products" element={<ConnectedProductsPage />} />
      <Route path="/products/:productId" element={<ConnectedProductDetailPage />} />
      <Route path="/products.html" element={<LegacyRedirect to="/products" />} />

      <Route path="/product-detail" element={<LegacyRedirect to="/products" />} />
      <Route path="/product-detail.html" element={<LegacyRedirect to="/products" />} />

      <Route path="/about" element={<AboutPage />} />
      <Route path="/about.html" element={<LegacyRedirect to="/about" />} />

      <Route path="/contact" element={<ContactPage />} />
      <Route path="/contact.html" element={<LegacyRedirect to="/contact" />} />

      <Route path="/wholesale" element={<WholesalePage />} />
      <Route path="/wholesale.html" element={<LegacyRedirect to="/wholesale" />} />

      <Route path="/account/auth" element={<CustomerAuthPage />} />
      <Route
        path="/account"
        element={
          <ProtectedRoute requireCustomer>
            <AccountPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute requireCustomer>
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute requireCustomer>
            <CheckoutPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute requireCustomer>
            <OrdersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders/:orderId"
        element={
          <ProtectedRoute requireCustomer>
            <OrderDetailPage />
          </ProtectedRoute>
        }
      />

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute requireAdmin>
            <AdminShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
