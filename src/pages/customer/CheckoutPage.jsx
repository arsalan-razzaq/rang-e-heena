import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { checkoutApi, createAddressApi, listAddressesApi } from "../../api/customerApi";
import { SkeletonBlock } from "../../components/Skeletons";
import UiIcon from "../../components/UiIcon";
import SiteLayout from "../../components/site/SiteLayout";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { formatPKR } from "../../lib/format";

const EMPTY_ADDRESS = {
  label: "",
  full_name: "",
  phone: "",
  line_1: "",
  line_2: "",
  city: "",
  state: "",
  postal_code: "",
  country: "Pakistan",
  is_default: true,
};

const PAYMENT_METHODS = {
  jazzcash: {
    label: "JazzCash",
    shortLabel: "JazzCash",
    description: "Order will be created only after your JazzCash payment is verified.",
    helper: "Online payment via JazzCash",
    cta: "Continue to JazzCash",
    topbar: "JazzCash",
    points: [
      "Secure JazzCash redirection",
      "Order placed only after payment confirmation",
      "Online payment in advance",
    ],
  },
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const { items, summary, refreshCart } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [notes, setNotes] = useState("");
  const [addressForm, setAddressForm] = useState(EMPTY_ADDRESS);
  const [loading, setLoading] = useState(true);
  const [savingAddress, setSavingAddress] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [paymentMethod] = useState("jazzcash");

  const hasItems = useMemo(() => items.length > 0, [items.length]);
  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [items]
  );
  const selectedAddress = useMemo(
    () => addresses.find((entry) => String(entry.id) === String(selectedAddressId)) || null,
    [addresses, selectedAddressId]
  );
  const selectedPaymentDetails = PAYMENT_METHODS[paymentMethod] || PAYMENT_METHODS.jazzcash;

  useEffect(() => {
    let ignore = false;

    async function loadAddresses() {
      setLoading(true);
      setError("");

      try {
        const list = await listAddressesApi(token);
        if (!ignore) {
          setAddresses(list);
          const defaultAddress = list.find((entry) => entry.is_default) || list[0];
          setSelectedAddressId(defaultAddress ? String(defaultAddress.id) : "");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load addresses.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadAddresses();

    return () => {
      ignore = true;
    };
  }, [token]);

  async function handleCreateAddress(event) {
    event.preventDefault();
    setSavingAddress(true);
    setError("");
    setMessage("");

    try {
      const payload = {
        ...addressForm,
        full_name: addressForm.full_name || user?.name || "",
      };
      await createAddressApi(token, payload);
      const list = await listAddressesApi(token);
      setAddresses(list);
      const defaultAddress = list.find((entry) => entry.is_default) || list[0];
      setSelectedAddressId(defaultAddress ? String(defaultAddress.id) : "");
      setAddressForm(EMPTY_ADDRESS);
      setMessage("Address added successfully.");
    } catch (err) {
      setError(err.message || "Unable to save address.");
    } finally {
      setSavingAddress(false);
    }
  }

  async function handlePlaceOrder(event) {
    event.preventDefault();

    if (!selectedAddressId) {
      setError("Please select an address.");
      return;
    }

    if (!hasItems) {
      setError("Cart is empty.");
      return;
    }

    setPlacingOrder(true);
    setError("");
    setMessage("");

    try {
      const { order, paymentRedirectUrl } = await checkoutApi(token, {
        address_id: Number(selectedAddressId),
        payment_method: paymentMethod,
        notes,
      });

      if (paymentRedirectUrl) {
        window.location.assign(paymentRedirectUrl);
        return;
      }

      await refreshCart();
      navigate(order ? `/orders/${order.id}` : "/orders");
    } catch (err) {
      setError(err.message || "Checkout failed.");
    } finally {
      setPlacingOrder(false);
    }
  }

  return (
    <SiteLayout
      pageId="customer-checkout"
      title="Checkout | Rang E Henna"
      description="Select shipping address and confirm order."
      topbarLeft="Checkout"
      topbarRight={selectedPaymentDetails.topbar}
    >
      <section>
        <div className="container customer-grid">
          <header className="section-head reveal">
            <div>
              <h1 className="h1 order-main-title"><UiIcon name="checkout" />Checkout</h1>
              <p>Confirm shipping address and continue to secure JazzCash payment.</p>
            </div>
          </header>

          <section className="order-process-strip reveal">
            <article className="order-process-step done">
              <UiIcon name="cart" />
              <div>
                <strong>Cart</strong>
                <span>Items reviewed</span>
              </div>
            </article>
            <article className="order-process-step active">
              <UiIcon name="checkout" />
              <div>
                <strong>Checkout</strong>
                <span>Address and notes</span>
              </div>
            </article>
            <article className="order-process-step">
              <UiIcon name="truck" />
              <div>
                <strong>Delivery</strong>
                <span>Order tracking starts</span>
              </div>
            </article>
          </section>

          {hasItems && (
            <section className="checkout-kpi-strip reveal show">
              <article className="checkout-kpi-card">
                <span><UiIcon name="package" />Products</span>
                <strong>{items.length}</strong>
                <p>{totalUnits} total units selected</p>
              </article>
              <article className="checkout-kpi-card">
                <span><UiIcon name="mapPin" />Saved Addresses</span>
                <strong>{addresses.length}</strong>
                <p>{selectedAddress ? "Address selected" : "Select delivery address"}</p>
              </article>
              <article className="checkout-kpi-card">
                <span><UiIcon name="wallet" />Payment Method</span>
                <strong>{selectedPaymentDetails.shortLabel}</strong>
                <p>{selectedPaymentDetails.description}</p>
              </article>
            </section>
          )}

          <article className="card order-checkout-note reveal">
            <p>
              <UiIcon name="shield" />
              Order will be placed only after your JazzCash payment is successfully verified.
            </p>
          </article>

          {error && <div className="admin-alert admin-alert-error">{error}</div>}
          {message && <div className="admin-alert admin-alert-success">{message}</div>}

          {!hasItems && (
            <article className="card order-empty-card">
              <h3><UiIcon name="alertCircle" />Your cart is empty.</h3>
              <p>Add products before checkout.</p>
              <Link className="btn btn-main" to="/products"><UiIcon name="package" />Browse Products</Link>
            </article>
          )}

          {hasItems && (
            <div className="checkout-pro-grid">
              <div className="checkout-main-column">
                <article className="card order-card-panel checkout-address-panel">
                  <header className="checkout-panel-head">
                    <h3 className="order-card-title"><UiIcon name="mapPin" />Select Shipping Address</h3>
                    <p>Choose where you want to receive this order.</p>
                  </header>

                  {loading ? (
                    <div className="skeleton-stack">
                      <SkeletonBlock className="skeleton-line" />
                      <SkeletonBlock className="skeleton-line" />
                      <SkeletonBlock className="skeleton-line" />
                    </div>
                  ) : (
                    <div className="checkout-address-list">
                      {addresses.map((address) => {
                        const isSelected = String(address.id) === selectedAddressId;
                        return (
                          <label key={address.id} className={`checkout-address-card ${isSelected ? "selected" : ""}`}>
                            <input
                              type="radio"
                              name="selectedAddress"
                              value={address.id}
                              checked={isSelected}
                              onChange={(event) => setSelectedAddressId(event.target.value)}
                            />
                            <div className="checkout-address-content">
                              <div className="checkout-address-head">
                                <strong><UiIcon name="user" />{address.full_name}</strong>
                                <div className="checkout-address-badges">
                                  {address.label && <span className="checkout-badge">{address.label}</span>}
                                  {address.is_default && <span className="checkout-badge checkout-badge-default"><UiIcon name="checkCircle" />Default</span>}
                                </div>
                              </div>
                              <p><UiIcon name="phone" />{address.phone}</p>
                              <p><UiIcon name="home" />{address.line_1}{address.line_2 ? `, ${address.line_2}` : ""}</p>
                              <p><UiIcon name="mapPin" />{address.city}, {address.state}, {address.postal_code}, {address.country}</p>
                            </div>
                          </label>
                        );
                      })}

                      {addresses.length === 0 && <p className="order-empty-text"><UiIcon name="alertCircle" />No address found. Add one below.</p>}
                    </div>
                  )}
                </article>

                <article className="card order-card-panel checkout-new-address-panel">
                  <header className="checkout-panel-head">
                    <h3 className="order-card-title"><UiIcon name="plus" />Add New Address</h3>
                    <p>Fill delivery details and save this address for current and future orders.</p>
                  </header>

                  {loading ? (
                    <div className="skeleton-stack">
                      <SkeletonBlock className="skeleton-line" />
                      <SkeletonBlock className="skeleton-line" />
                      <SkeletonBlock className="skeleton-line" />
                      <SkeletonBlock className="skeleton-line" />
                      <SkeletonBlock className="skeleton-line" />
                      <SkeletonBlock className="skeleton-line skeleton-line-sm" />
                    </div>
                  ) : (
                    <form className="form customer-checkout-form" onSubmit={handleCreateAddress}>
                      <div className="form-2">
                        <div className="form-row">
                          <label><UiIcon name="list" />Address Label</label>
                          <input value={addressForm.label} onChange={(event) => setAddressForm((prev) => ({ ...prev, label: event.target.value }))} placeholder="Home, Office, Shop" />
                        </div>
                        <div className="form-row">
                          <label><UiIcon name="user" />Recipient Name</label>
                          <input value={addressForm.full_name} onChange={(event) => setAddressForm((prev) => ({ ...prev, full_name: event.target.value }))} placeholder="Enter receiver full name" required />
                        </div>
                      </div>

                      <div className="form-2">
                        <div className="form-row">
                          <label><UiIcon name="phone" />Mobile Number</label>
                          <input value={addressForm.phone} onChange={(event) => setAddressForm((prev) => ({ ...prev, phone: event.target.value }))} placeholder="03xx xxxxxxx" required />
                        </div>
                        <div className="form-row">
                          <label><UiIcon name="mapPin" />City</label>
                          <input value={addressForm.city} onChange={(event) => setAddressForm((prev) => ({ ...prev, city: event.target.value }))} placeholder="e.g. Karachi" required />
                        </div>
                      </div>

                      <div className="form-row">
                        <label><UiIcon name="home" />Street Address</label>
                        <input value={addressForm.line_1} onChange={(event) => setAddressForm((prev) => ({ ...prev, line_1: event.target.value }))} placeholder="House no, street, area" required />
                      </div>
                      <div className="form-row">
                        <label><UiIcon name="home" />Apartment / Landmark (Optional)</label>
                        <input value={addressForm.line_2} onChange={(event) => setAddressForm((prev) => ({ ...prev, line_2: event.target.value }))} placeholder="Flat, floor, nearby landmark" />
                      </div>

                      <div className="form-2">
                        <div className="form-row">
                          <label><UiIcon name="mapPin" />State / Province</label>
                          <input value={addressForm.state} onChange={(event) => setAddressForm((prev) => ({ ...prev, state: event.target.value }))} placeholder="e.g. Sindh" required />
                        </div>
                        <div className="form-row">
                          <label><UiIcon name="receipt" />Postal Code</label>
                          <input value={addressForm.postal_code} onChange={(event) => setAddressForm((prev) => ({ ...prev, postal_code: event.target.value }))} placeholder="e.g. 75500" required />
                        </div>
                      </div>

                      <button className="btn btn-soft checkout-save-address-btn" type="submit" disabled={savingAddress}>
                        <UiIcon name="checkCircle" />{savingAddress ? "Saving..." : "Save This Address"}
                      </button>
                    </form>
                  )}
                </article>
              </div>

              <form className="card order-card-panel checkout-summary-panel" onSubmit={handlePlaceOrder}>
                <header className="checkout-panel-head">
                  <h3 className="order-card-title"><UiIcon name="receipt" />Order Review</h3>
                  <p>Double-check details and continue to JazzCash.</p>
                </header>

                <div className="checkout-item-list">
                  {items.map((item) => (
                    <article key={item.id} className="checkout-item-row">
                      <div>
                        <strong>{item?.product?.name || "Product"}</strong>
                        <span>SKU: {item?.product?.sku || "N/A"} | Qty: {item.quantity}</span>
                      </div>
                      <p>{formatPKR(item.line_total || 0)}</p>
                    </article>
                  ))}
                </div>

                <div className="checkout-summary-box">
                  <div className="summary-row order-summary-row"><span><UiIcon name="list" />Total Units</span><strong>{totalUnits}</strong></div>
                  <div className="summary-row order-summary-row"><span><UiIcon name="receipt" />Subtotal</span><strong>{formatPKR(summary.subtotal || 0)}</strong></div>
                  <div className="summary-row order-summary-row"><span><UiIcon name="checkCircle" />Discount</span><strong>{formatPKR(summary.discount_total || 0)}</strong></div>
                  <div className="summary-row summary-row-total order-summary-row"><span><UiIcon name="wallet" />Total</span><strong>{formatPKR(summary.total || 0)}</strong></div>
                </div>

                <div className="checkout-payment-methods">
                  <p className="checkout-payment-label"><UiIcon name="wallet" />Payment Method</p>
                  <div className="checkout-payment-grid">
                    {Object.entries(PAYMENT_METHODS).map(([value, details]) => (
                      <label key={value} className={`checkout-payment-card ${paymentMethod === value ? "selected" : ""}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={value}
                          checked
                          readOnly
                        />
                        <strong>{details.label}</strong>
                        <span>{details.description}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-row checkout-notes-field">
                  <label><UiIcon name="note" />Order Notes</label>
                  <textarea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Optional delivery note for rider" />
                </div>

                <div className="checkout-selected-address">
                  <p><UiIcon name="mapPin" />Delivery Address</p>
                  {selectedAddress ? (
                    <strong>
                      {selectedAddress.full_name}, {selectedAddress.line_1}, {selectedAddress.city}
                    </strong>
                  ) : (
                    <strong>Please select an address to continue.</strong>
                  )}
                </div>

                <div className="checkout-summary-points">
                  <p><UiIcon name="shield" />{selectedPaymentDetails.points[0]}</p>
                  <p><UiIcon name="truck" />{selectedPaymentDetails.points[1]}</p>
                  <p><UiIcon name="checkCircle" />{selectedPaymentDetails.points[2]}</p>
                </div>

                <button className="btn btn-main checkout-place-btn" type="submit" disabled={placingOrder}>
                  <UiIcon name="checkout" />{placingOrder ? "Placing Order..." : selectedPaymentDetails.cta}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
