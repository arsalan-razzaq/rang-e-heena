import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import UiIcon from "../UiIcon";
import { useAuth } from "../../context/AuthContext";

export default function AdminShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get("tab") || "overview";
  const currentPanel = searchParams.get("panel") || "catalog";

  const navItems = [
    { to: "/admin?tab=overview", tab: "overview", label: "Overview", icon: "receipt" },
    { to: "/admin?tab=orders", tab: "orders", label: "Orders", icon: "truck" },
    { to: "/admin?tab=products&panel=catalog", tab: "products", panel: "catalog", label: "Products", icon: "package" },
    { to: "/admin?tab=products&panel=meta", tab: "products", panel: "meta", label: "Catalog Setup", icon: "list" },
    { to: "/admin?tab=settings", tab: "settings", label: "Settings", icon: "shield" },
  ];

  function isNavActive(item) {
    if (item.tab !== currentTab) {
      return false;
    }

    if (item.panel) {
      return item.panel === currentPanel;
    }

    return true;
  }

  async function handleLogout() {
    await logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-head">
          <p className="admin-sidebar-badge">Admin Workspace</p>
          <h1>Rang E Henna</h1>
          <p>Manage catalog, orders, and store operations from one place.</p>
        </div>

        <nav className="admin-nav">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className={`admin-nav-link${isNavActive(item) ? " active" : ""}`}>
              <UiIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="admin-user">
          <strong><UiIcon name="user" />{user?.name || "Admin"}</strong>
          <span>{user?.email}</span>
        </div>

        <div className="admin-sidebar-actions">
          <a className="btn btn-soft" href="/products"><UiIcon name="eye" />View Storefront</a>
          <button className="btn btn-soft" type="button" onClick={handleLogout}>
            <UiIcon name="lock" />Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
