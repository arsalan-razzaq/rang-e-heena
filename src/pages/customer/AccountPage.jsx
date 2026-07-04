import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { listOrdersApi } from "../../api/customerApi";
import SiteLayout from "../../components/site/SiteLayout";
import { useAuth } from "../../context/AuthContext";
import { formatPKR } from "../../lib/format";

export default function AccountPage() {
  const { token, user, updateProfile, changePassword, logout } = useAuth();
  const [profileForm, setProfileForm] = useState({ name: "", email: "", phone: "" });
  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });
  const [orders, setOrders] = useState([]);
  const [ordersMeta, setOrdersMeta] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setProfileForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
    });
  }, [user]);

  useEffect(() => {
    let ignore = false;

    async function loadOrders() {
      try {
        const response = await listOrdersApi(token, { per_page: 5 });
        if (!ignore) {
          setOrders(response.items || []);
          setOrdersMeta(response.meta || null);
        }
      } catch {
        if (!ignore) {
          setOrders([]);
          setOrdersMeta(null);
        }
      }
    }

    loadOrders();
    return () => {
      ignore = true;
    };
  }, [token]);

  async function handleProfileSave(event) {
    event.preventDefault();
    setSavingProfile(true);
    setError("");
    setMessage("");

    try {
      await updateProfile(profileForm);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.message || "Profile update failed.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSave(event) {
    event.preventDefault();
    setSavingPassword(true);
    setError("");
    setMessage("");

    try {
      await changePassword(passwordForm);
      setPasswordForm({ current_password: "", password: "", password_confirmation: "" });
      setMessage("Password changed successfully.");
    } catch (err) {
      setError(err.message || "Password change failed.");
    } finally {
      setSavingPassword(false);
    }
  }

  async function handleLogout() {
    await logout();
  }

  const accountDetails = useMemo(() => {
    const createdAt = user?.created_at ? new Date(user.created_at) : null;
    const memberSince = createdAt && !Number.isNaN(createdAt.valueOf())
      ? createdAt.toLocaleDateString()
      : "-";

    return [
      { label: "Name", value: user?.name || "-" },
      { label: "Email", value: user?.email || "-" },
      { label: "Phone", value: user?.phone || "-" },
      { label: "Role", value: user?.role || "-" },
      { label: "Email Status", value: user?.email_verified_at ? "Verified" : "Pending" },
      { label: "Member Since", value: memberSince },
      { label: "Total Orders", value: String(ordersMeta?.total ?? orders.length ?? 0) },
    ];
  }, [orders.length, ordersMeta?.total, user]);

  return (
    <SiteLayout
      pageId="customer-account"
      title="My Account | Rang E Henna"
      description="Manage your customer account and orders."
      topbarLeft="Customer Dashboard"
      topbarRight="Profile, password, and order history"
    >
      <section className="customer-account-section">
        <div className="container customer-account-shell">
          <aside className="card customer-account-sidebar reveal">
            <header className="customer-account-sidebar-head">
              <div className="customer-avatar" aria-hidden="true">
                {(user?.name || "C").slice(0, 1).toUpperCase()}
              </div>
              <div>
                <h2>{user?.name || "Customer Account"}</h2>
                <p>{user?.email || "No email found"}</p>
              </div>
            </header>

            <div className="customer-account-detail-list">
              {accountDetails.map((detail) => (
                <article key={detail.label} className="customer-account-detail-item">
                  <span>{detail.label}</span>
                  <strong>{detail.value}</strong>
                </article>
              ))}
            </div>

            <div className="customer-account-sidebar-actions">
              <Link className="btn btn-soft" to="/orders">All Orders</Link>
              <Link className="btn btn-soft" to="/cart">Open Cart</Link>
              <button className="btn btn-main" type="button" onClick={handleLogout}>Logout</button>
            </div>
          </aside>

          <div className="customer-account-main">
            {(error || message) && (
              <div className="customer-account-alerts">
                {error && <div className="admin-alert admin-alert-error">{error}</div>}
                {message && <div className="admin-alert admin-alert-success">{message}</div>}
              </div>
            )}

            <article className="card customer-account-panel reveal">
              <header className="customer-account-panel-head">
                <div>
                  <h3>Profile Details</h3>
                  <p>Update your basic account information.</p>
                </div>
              </header>
              <form className="form customer-account-form" onSubmit={handleProfileSave}>
                <div className="form-row">
                  <label>Name</label>
                  <input value={profileForm.name} onChange={(event) => setProfileForm((prev) => ({ ...prev, name: event.target.value }))} required />
                </div>
                <div className="form-2">
                  <div className="form-row">
                    <label>Email</label>
                    <input type="email" value={profileForm.email} onChange={(event) => setProfileForm((prev) => ({ ...prev, email: event.target.value }))} required />
                  </div>
                  <div className="form-row">
                    <label>Phone</label>
                    <input value={profileForm.phone} onChange={(event) => setProfileForm((prev) => ({ ...prev, phone: event.target.value }))} />
                  </div>
                </div>
                <button className="btn btn-main" type="submit" disabled={savingProfile}>{savingProfile ? "Saving..." : "Save Profile"}</button>
              </form>
            </article>

            <article className="card customer-account-panel reveal">
              <header className="customer-account-panel-head">
                <div>
                  <h3>Change Password</h3>
                  <p>Use a strong password to keep your account secure.</p>
                </div>
              </header>
              <form className="form customer-account-form" onSubmit={handlePasswordSave}>
                <div className="form-row">
                  <label>Current Password</label>
                  <input type="password" value={passwordForm.current_password} onChange={(event) => setPasswordForm((prev) => ({ ...prev, current_password: event.target.value }))} required />
                </div>
                <div className="form-2">
                  <div className="form-row">
                    <label>New Password</label>
                    <input type="password" minLength={8} value={passwordForm.password} onChange={(event) => setPasswordForm((prev) => ({ ...prev, password: event.target.value }))} required />
                  </div>
                  <div className="form-row">
                    <label>Confirm New Password</label>
                    <input type="password" minLength={8} value={passwordForm.password_confirmation} onChange={(event) => setPasswordForm((prev) => ({ ...prev, password_confirmation: event.target.value }))} required />
                  </div>
                </div>
                <button className="btn btn-main" type="submit" disabled={savingPassword}>{savingPassword ? "Updating..." : "Change Password"}</button>
              </form>
            </article>

            <article className="card customer-account-panel reveal">
              <header className="customer-account-panel-head customer-account-panel-head-orders">
                <div>
                  <h3>Recent Orders</h3>
                  <p>Latest orders from your account.</p>
                </div>
                <Link className="pill" to="/orders">View All</Link>
              </header>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Status</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.order_number}</td>
                        <td>{order.status}</td>
                        <td>{formatPKR(order.total_amount || 0)}</td>
                        <td><Link to={`/orders/${order.id}`}>Details</Link></td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={4}>No orders found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
