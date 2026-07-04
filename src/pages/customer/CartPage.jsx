import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PanelSkeleton, TableSkeleton } from "../../components/Skeletons";
import SafeImage from "../../components/SafeImage";
import UiIcon from "../../components/UiIcon";
import SiteLayout from "../../components/site/SiteLayout";
import { useCart } from "../../context/CartContext";
import { formatPKR } from "../../lib/format";

export default function CartPage() {
  const navigate = useNavigate();
  const { items, summary, updateItem, removeItem, loading, error } = useCart();
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [draftQty, setDraftQty] = useState({});

  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [items]
  );

  useEffect(() => {
    setDraftQty(
      Object.fromEntries(
        items.map((item) => [item.id, String(Math.max(1, Number(item.quantity || 1)))])
      )
    );
  }, [items]);

  function sanitizeQuantity(value, fallback = 1) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      return Math.max(1, fallback);
    }
    return Math.max(1, Math.floor(parsed));
  }

  function handleDraftChange(itemId, value) {
    if (value === "") {
      setDraftQty((prev) => ({ ...prev, [itemId]: "" }));
      return;
    }

    const clean = value.replace(/[^\d]/g, "");
    setDraftQty((prev) => ({ ...prev, [itemId]: clean }));
  }

  async function handleQuantityUpdate(itemId, quantity) {
    setBusyId(itemId);
    setActionError("");
    try {
      await updateItem(itemId, sanitizeQuantity(quantity));
    } catch (err) {
      setActionError(err.message || "Unable to update quantity.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleRemove(itemId) {
    setBusyId(itemId);
    setActionError("");
    try {
      await removeItem(itemId);
    } catch (err) {
      setActionError(err.message || "Unable to remove item.");
    } finally {
      setBusyId(null);
    }
  }

  async function applyDraftQuantity(item) {
    const currentQty = Number(item.quantity || 1);
    const nextQty = sanitizeQuantity(draftQty[item.id], currentQty);

    setDraftQty((prev) => ({ ...prev, [item.id]: String(nextQty) }));
    if (nextQty !== currentQty) {
      await handleQuantityUpdate(item.id, nextQty);
    }
  }

  async function stepQuantity(item, delta) {
    const currentQty = Number(item.quantity || 1);
    const draftValue = sanitizeQuantity(draftQty[item.id], currentQty);
    const nextQty = Math.max(1, draftValue + delta);

    setDraftQty((prev) => ({ ...prev, [item.id]: String(nextQty) }));
    if (nextQty !== currentQty) {
      await handleQuantityUpdate(item.id, nextQty);
    }
  }

  return (
    <SiteLayout
      pageId="customer-cart"
      title="Cart | Rang E Henna"
      description="Review cart items and proceed to checkout."
      topbarLeft="Shopping Cart"
      topbarRight="Update quantities and place order"
    >
      <section>
        <div className="container customer-grid">
          <header className="section-head reveal">
            <div>
              <h1 className="h1 order-main-title"><UiIcon name="cart" />Your Cart</h1>
              <p>Review items, update quantity, then continue to checkout.</p>
            </div>
            <Link className="pill" to="/products">Add More Products</Link>
          </header>

          <section className="order-process-strip reveal">
            <article className="order-process-step active">
              <UiIcon name="cart" />
              <div>
                <strong>Cart</strong>
                <span>Review selected products</span>
              </div>
            </article>
            <article className="order-process-step">
              <UiIcon name="checkout" />
              <div>
                <strong>Checkout</strong>
                <span>Address and confirmation</span>
              </div>
            </article>
            <article className="order-process-step">
              <UiIcon name="package" />
              <div>
                <strong>Order Tracking</strong>
                <span>Monitor status updates</span>
              </div>
            </article>
          </section>

          {loading && (
            <>
              <PanelSkeleton blocks={2} />
              <TableSkeleton rows={3} />
              <PanelSkeleton blocks={4} />
            </>
          )}
          {error && <div className="admin-alert admin-alert-error">{error}</div>}
          {actionError && <div className="admin-alert admin-alert-error">{actionError}</div>}

          {!loading && items.length === 0 && (
            <article className="card order-empty-card">
              <h3><UiIcon name="alertCircle" />Your cart is empty</h3>
              <p>Add products from catalog to continue.</p>
              <Link className="btn btn-main" to="/products"><UiIcon name="package" />Browse Products</Link>
            </article>
          )}

          {!loading && items.length > 0 && (
            <div className="cart-layout">
              <div className="cart-items-column">
                <article className="card cart-highlight-card">
                  <div className="cart-highlight-title">
                    <UiIcon name="shield" />
                    <strong>Secure checkout with JazzCash payment</strong>
                  </div>
                  <p>
                    Quantity and pricing are live synced. Complete JazzCash payment to place the order.
                  </p>
                </article>

                <div className="cart-item-list">
                  {items.map((item, index) => {
                    const unitPrice = Number(item.discount_price ?? item.unit_price ?? 0);
                    const originalPrice = Number(item.unit_price || unitPrice);
                    const lineSavings = Math.max(0, (originalPrice - unitPrice) * Number(item.quantity || 0));
                    const inStock = Number(item?.product?.stock_quantity || 0) > 0;
                    const isBusy = busyId === item.id;

                    return (
                      <article className="card cart-item-card" key={item.id}>
                        <div className="cart-item-media">
                          <SafeImage
                            src={item?.product?.image_url}
                            alt={item?.product?.name || "Cart product"}
                            index={index}
                          />
                        </div>

                        <div className="cart-item-content">
                          <div className="cart-item-head">
                            <div>
                              <p className="cart-item-sku">
                                <UiIcon name="receipt" />
                                SKU: {item?.product?.sku || "N/A"}
                              </p>
                              <h3>{item?.product?.name || "Product"}</h3>
                              <span className={`cart-stock-chip ${inStock ? "in" : "out"}`}>
                                <UiIcon name={inStock ? "checkCircle" : "alertCircle"} />
                                {inStock ? "In stock" : "Out of stock"}
                              </span>
                            </div>

                            <button
                              className="btn btn-soft cart-remove-btn"
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleRemove(item.id)}
                            >
                              <UiIcon name="trash" />
                              Remove
                            </button>
                          </div>

                          <div className="cart-price-row">
                            <div className="cart-price-block">
                              <span>Unit Price</span>
                              <strong>{formatPKR(unitPrice)}</strong>
                              {originalPrice > unitPrice && <em>{formatPKR(originalPrice)}</em>}
                            </div>

                            <div className="cart-price-block">
                              <span>Line Total</span>
                              <strong>{formatPKR(item.line_total || 0)}</strong>
                              {lineSavings > 0 && <em className="cart-saving">Save {formatPKR(lineSavings)}</em>}
                            </div>
                          </div>

                          <div className="cart-qty-row">
                            <div className="cart-qty-control">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                disabled={isBusy}
                                onClick={() => stepQuantity(item, -1)}
                              >
                                <UiIcon name="minus" />
                              </button>
                              <input
                                type="number"
                                min={1}
                                value={draftQty[item.id] ?? String(item.quantity || 1)}
                                onChange={(event) => handleDraftChange(item.id, event.target.value)}
                                onKeyDown={(event) => {
                                  if (event.key === "Enter") {
                                    event.preventDefault();
                                    applyDraftQuantity(item);
                                  }
                                }}
                                disabled={isBusy}
                              />
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                disabled={isBusy}
                                onClick={() => stepQuantity(item, 1)}
                              >
                                <UiIcon name="plus" />
                              </button>
                            </div>
                            <button
                              className="btn btn-soft cart-update-btn"
                              type="button"
                              disabled={isBusy}
                              onClick={() => applyDraftQuantity(item)}
                            >
                              <UiIcon name="checkCircle" />
                              {isBusy ? "Updating..." : "Update"}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <aside className="card customer-summary-card order-card-panel cart-summary-panel">
                <h3 className="order-card-title"><UiIcon name="wallet" />Order Summary</h3>
                <div className="summary-row order-summary-row">
                  <span><UiIcon name="list" />Total Units</span>
                  <strong>{totalUnits}</strong>
                </div>
                <div className="summary-row order-summary-row">
                  <span><UiIcon name="receipt" />Subtotal</span>
                  <strong>{formatPKR(summary.subtotal || 0)}</strong>
                </div>
                <div className="summary-row order-summary-row">
                  <span><UiIcon name="checkCircle" />Discount</span>
                  <strong>{formatPKR(summary.discount_total || 0)}</strong>
                </div>
                <div className="summary-row summary-row-total order-summary-row">
                  <span><UiIcon name="wallet" />Total</span>
                  <strong>{formatPKR(summary.total || 0)}</strong>
                </div>

                <div className="cart-summary-points">
                  <p><UiIcon name="shield" />Safe and verified checkout flow</p>
                  <p><UiIcon name="truck" />Fast dispatch after confirmation</p>
                  <p><UiIcon name="checkCircle" />Quantity updates are live</p>
                </div>

                <button className="btn btn-main" type="button" onClick={() => navigate("/checkout")}>
                  <UiIcon name="arrowRight" />Proceed To Checkout
                </button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
