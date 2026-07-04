import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
    >
      {children}
    </NavLink>
  );
}

export default function SiteHeader({ topbarLeft, topbarRight, hideTopbar = false }) {
  const { isAuthenticated, isCustomer } = useAuth();
  const { cartCount } = useCart();

  const accountHref = isCustomer ? "/account" : "/account/auth";
  const accountLabel = isCustomer ? "My Account" : "Account";
  const cartHref = isCustomer ? "/cart" : "/account/auth";

  return (
    <>
      {!hideTopbar && (
        <div className="topbar">
          <div className="container">
            <span>{topbarLeft || "Premium Henna Products"}</span>
            <span>{topbarRight || "Fast dispatch across Pakistan"}</span>
          </div>
        </div>
      )}
      <header className="nav-wrap">
        <div className="container">
          <div className="nav">
            <a className="brand" href="/" aria-label="Rang E Henna home">
              <img src="/images/logo.png" alt="Rang E Henna logo" />
            </a>

            <nav className="links" aria-label="Primary navigation">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/products">Products</NavItem>
              <NavItem to="/about">About</NavItem>
              <NavItem to="/contact">Contact</NavItem>
            </nav>

            <div className="actions">
              <a className="btn btn-soft auth-link" href={accountHref}>{accountLabel}</a>
              <a className="btn btn-icon" href={cartHref} aria-label="Open cart">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 5h2l2.1 10.1a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H7" />
                  <circle cx={10} cy={19} r="1.4" />
                  <circle cx={17} cy={19} r="1.4" />
                </svg>
                {isAuthenticated && isCustomer && cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </a>
              <button id="menuBtn" className="menu" type="button" aria-expanded="false" aria-label="Open menu">+</button>
            </div>
          </div>

          <div id="mobileMenu" className="mobile">
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href={accountHref}>{accountLabel}</a>
            <a href={cartHref}>Cart</a>
          </div>
        </div>
      </header>
    </>
  );
}
