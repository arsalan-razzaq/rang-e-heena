import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOrderApi } from "../../api/customerApi";
import { PanelSkeleton, TableSkeleton } from "../../components/Skeletons";
import UiIcon from "../../components/UiIcon";
import SiteLayout from "../../components/site/SiteLayout";
import { useAuth } from "../../context/AuthContext";
import { formatPKR } from "../../lib/format";

function formatLabel(value, fallback = "N/A") {
  const raw = String(value || "").trim();
  if (!raw) {
    return fallback;
  }

  return raw
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getOrderStatusIcon(status = "") {
  const value = String(status || "").toLowerCase();
  if (["delivered", "completed"].includes(value)) return "checkCircle";
  if (["cancelled", "failed"].includes(value)) return "alertCircle";
  if (["shipped", "dispatched", "in_transit", "in-transit", "out_for_delivery", "out-for-delivery"].includes(value)) return "truck";
  if (["processing", "confirmed", "packed"].includes(value)) return "package";
  if (["pending"].includes(value)) return "clock";
  return "receipt";
}

function getPaymentStatusIcon(status = "") {
  const value = String(status).toLowerCase();
  if (["paid", "completed"].includes(value)) return "checkCircle";
  if (["failed", "refunded"].includes(value)) return "alertCircle";
  return "wallet";
}

export default function OrderDetailPage() {
  const { orderId } = useParams();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function getOrderStatusTone(status = "") {
    const value = String(status).toLowerCase();
    if (["delivered", "completed"].includes(value)) return "done";
    if (["cancelled", "failed"].includes(value)) return "danger";
    if (["pending", "processing", "confirmed", "shipped", "dispatched", "in_transit", "in-transit", "out_for_delivery", "out-for-delivery", "packed"].includes(value)) return "progress";
    return "neutral";
  }

  function getPaymentStatusTone(status = "") {
    const value = String(status).toLowerCase();
    if (["paid", "completed"].includes(value)) return "done";
    if (["failed", "refunded"].includes(value)) return "danger";
    if (["pending", "unpaid", "cod"].includes(value)) return "progress";
    return "neutral";
  }

  useEffect(() => {
    let ignore = false;

    async function loadOrder() {
      setLoading(true);
      setError("");

      try {
        const data = await getOrderApi(token, orderId);
        if (!ignore) {
          setOrder(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load order details.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadOrder();
    return () => {
      ignore = true;
    };
  }, [orderId, token]);

  const orderMeta = useMemo(() => {
    const items = order?.items || [];
    const orderCode = order?.order_number || `#${order?.id || orderId}`;
    const statusValue = String(order?.status || "pending").toLowerCase();
    const paymentStatusValue = String(order?.payment_status || "pending").toLowerCase();
    const placedDate = order?.placed_at || order?.created_at || null;
    const totalUnits = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

    return {
      items,
      orderCode,
      statusValue,
      paymentStatusValue,
      placedDate,
      totalUnits,
      displayStatus: formatLabel(order?.status, "Pending"),
      displayPaymentStatus: formatLabel(order?.payment_status, "Pending"),
      displayPaymentMethod: formatLabel(order?.payment_method, "JazzCash"),
    };
  }, [order, orderId]);

  return (
    <SiteLayout
      pageId="customer-order-detail"
      title="Order Details | Rang E Henna"
      description="View full order details and items."
      topbarLeft="Order Details"
      topbarRight="Track your placed order"
    >
      <section>
        <div className="container customer-grid">
          {loading && (
            <>
              <PanelSkeleton blocks={3} />
              <TableSkeleton rows={4} />
            </>
          )}
          {error && <div className="admin-alert admin-alert-error">{error}</div>}

          {!loading && !error && order && (
            <>
              <header className="card order-detail-hero reveal show">
                <div className="order-detail-hero-main">
                  <p className="order-detail-eyebrow"><UiIcon name="receipt" />Order Snapshot</p>
                  <h1 className="h1 order-main-title order-detail-title">Order {orderMeta.orderCode}</h1>
                  <p className="order-detail-subtitle">
                    <UiIcon name="calendar" />
                    {orderMeta.placedDate ? new Date(orderMeta.placedDate).toLocaleString() : "Date not available"}
                  </p>
                  <div className="order-chip-row">
                    <span className={`order-status-chip ${getOrderStatusTone(orderMeta.statusValue)}`}>
                      <UiIcon name={getOrderStatusIcon(orderMeta.statusValue)} />
                      {orderMeta.displayStatus}
                    </span>
                    <span className={`payment-status-chip ${getPaymentStatusTone(orderMeta.paymentStatusValue)}`}>
                      <UiIcon name={getPaymentStatusIcon(orderMeta.paymentStatusValue)} />
                      {orderMeta.displayPaymentStatus}
                    </span>
                    <span className="order-date-chip">
                      <UiIcon name="checkout" />
                      {orderMeta.displayPaymentMethod}
                    </span>
                  </div>
                </div>

                <div className="order-detail-hero-aside">
                  <Link className="pill" to="/orders">Back to Orders</Link>
                  <div className="order-detail-hero-kpis">
                    <article>
                      <span>Items</span>
                      <strong>{orderMeta.items.length}</strong>
                    </article>
                    <article>
                      <span>Units</span>
                      <strong>{orderMeta.totalUnits}</strong>
                    </article>
                    <article>
                      <span>Total</span>
                      <strong>{formatPKR(order.total_amount || 0)}</strong>
                    </article>
                  </div>
                </div>
              </header>

              <section className="order-process-strip reveal show">
                <article className="order-process-step done">
                  <UiIcon name="checkout" />
                  <div>
                    <strong>Order Confirmed</strong>
                    <span>Your order has been placed</span>
                  </div>
                </article>
                <article className={`order-process-step ${["processing", "confirmed"].includes(orderMeta.statusValue) ? "active" : ""}`}>
                  <UiIcon name="package" />
                  <div>
                    <strong>Processing</strong>
                    <span>Packaging and verification</span>
                  </div>
                </article>
                <article className={`order-process-step ${["delivered", "completed"].includes(orderMeta.statusValue) ? "done" : ""}`}>
                  <UiIcon name="truck" />
                  <div>
                    <strong>Delivery</strong>
                    <span>Shipping and completion</span>
                  </div>
                </article>
              </section>

              <div className="order-detail-core">
                <div className="order-detail-main">
                  <article className="card order-card-panel order-detail-address-card">
                    <h3 className="order-card-title"><UiIcon name="mapPin" />Shipping Address</h3>
                    <p className="order-address-line"><UiIcon name="user" />{order?.address?.full_name || "Not available"}</p>
                    <p className="order-address-line"><UiIcon name="phone" />{order?.address?.phone || "Not available"}</p>
                    <p className="order-address-line"><UiIcon name="home" />{order?.address?.line_1 || "-"}{order?.address?.line_2 ? `, ${order.address.line_2}` : ""}</p>
                    <p className="order-address-line"><UiIcon name="mapPin" />{order?.address?.city || "-"}, {order?.address?.state || "-"}, {order?.address?.postal_code || "-"}, {order?.address?.country || "-"}</p>
                  </article>

                  <article className="card order-card-panel order-detail-items-card">
                    <header className="order-detail-items-head">
                      <h3 className="order-card-title"><UiIcon name="list" />Items</h3>
                      <span className="order-detail-items-pill">{orderMeta.items.length} products</span>
                    </header>

                    <div className="order-item-list">
                      {orderMeta.items.map((item) => (
                        <article className="order-item-row" key={item.id}>
                          <div className="order-item-main">
                            <strong><UiIcon name="package" />{item.product_name || "Product"}</strong>
                            <p>SKU: {item.sku || "N/A"}</p>
                          </div>
                          <div className="order-item-pricing">
                            <span>Qty {item.quantity}</span>
                            <span>{formatPKR(item.discount_price || item.unit_price)}</span>
                            <strong>{formatPKR(item.line_total || 0)}</strong>
                          </div>
                        </article>
                      ))}

                      {orderMeta.items.length === 0 && (
                        <p className="order-empty-text"><UiIcon name="alertCircle" />No order items found.</p>
                      )}
                    </div>
                  </article>
                </div>

                <aside className="card order-card-panel order-detail-summary-card">
                  <h3 className="order-card-title"><UiIcon name="wallet" />Payment Summary</h3>
                  <div className="summary-row order-summary-row"><span><UiIcon name="receipt" />Subtotal</span><strong>{formatPKR(order.subtotal || 0)}</strong></div>
                  <div className="summary-row order-summary-row"><span><UiIcon name="checkCircle" />Discount</span><strong>{formatPKR(order.discount_total || 0)}</strong></div>
                  <div className="summary-row summary-row-total order-summary-row"><span><UiIcon name="wallet" />Total</span><strong>{formatPKR(order.total_amount || 0)}</strong></div>

                  <div className="order-detail-note">
                    <p><UiIcon name="shield" />Your order details are saved and can be tracked from order history.</p>
                  </div>
                </aside>
              </div>
            </>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

