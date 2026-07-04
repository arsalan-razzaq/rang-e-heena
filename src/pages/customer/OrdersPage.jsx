import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { listOrdersApi } from "../../api/customerApi";
import { TableSkeleton } from "../../components/Skeletons";
import UiIcon from "../../components/UiIcon";
import SiteLayout from "../../components/site/SiteLayout";
import { useAuth } from "../../context/AuthContext";
import { formatPKR } from "../../lib/format";

export default function OrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const orderStats = useMemo(() => {
    const total = Number(meta?.total || orders.length || 0);
    const processing = orders.filter((order) => ["pending", "processing", "confirmed"].includes(String(order?.status || "").toLowerCase())).length;
    const completed = orders.filter((order) => ["delivered", "completed"].includes(String(order?.status || "").toLowerCase())).length;

    return { total, processing, completed };
  }, [meta?.total, orders]);

  function getOrderStatusTone(status = "") {
    const value = String(status).toLowerCase();
    if (["delivered", "completed"].includes(value)) return "done";
    if (["cancelled", "failed"].includes(value)) return "danger";
    if (["pending", "processing", "confirmed", "shipped", "dispatched", "in_transit", "in-transit", "out_for_delivery", "out-for-delivery", "packed"].includes(value)) return "progress";
    return "neutral";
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

  function getPaymentStatusTone(status = "") {
    const value = String(status).toLowerCase();
    if (["paid", "completed"].includes(value)) return "done";
    if (["failed", "refunded"].includes(value)) return "danger";
    if (["pending", "unpaid", "cod"].includes(value)) return "progress";
    return "neutral";
  }

  function getPaymentStatusIcon(status = "") {
    const value = String(status).toLowerCase();
    if (["paid", "completed"].includes(value)) return "checkCircle";
    if (["failed", "refunded"].includes(value)) return "alertCircle";
    return "wallet";
  }

  useEffect(() => {
    let ignore = false;

    async function loadOrders() {
      setLoading(true);
      setError("");

      try {
        const response = await listOrdersApi(token, { per_page: 10, page });
        if (!ignore) {
          setOrders(response.items || []);
          setMeta(response.meta || null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load orders.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadOrders();
    return () => {
      ignore = true;
    };
  }, [page, token]);

  return (
    <SiteLayout
      pageId="customer-orders"
      title="My Orders | Rang E Henna"
      description="Track all customer orders and statuses."
      topbarLeft="Order History"
      topbarRight="Track your order statuses"
    >
      <section>
        <div className="container customer-grid">
          <header className="section-head reveal">
            <div>
              <h1 className="h1 order-main-title"><UiIcon name="package" />My Orders</h1>
              <p>Review all your placed orders and their current status.</p>
            </div>
            <Link className="pill" to="/account">Back to Account</Link>
          </header>

          <section className="order-stats-grid reveal">
            <article className="order-stat-card">
              <span><UiIcon name="receipt" />Total Orders</span>
              <strong>{orderStats.total}</strong>
            </article>
            <article className="order-stat-card">
              <span><UiIcon name="clock" />In Progress</span>
              <strong>{orderStats.processing}</strong>
            </article>
            <article className="order-stat-card">
              <span><UiIcon name="checkCircle" />Completed</span>
              <strong>{orderStats.completed}</strong>
            </article>
          </section>

          {loading && <TableSkeleton rows={6} />}
          {error && <div className="admin-alert admin-alert-error">{error}</div>}

          {!loading && !error && (
            <article className="card order-card-panel">
              <h3 className="order-card-title"><UiIcon name="list" />Order Timeline</h3>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order #</th>
                      <th>Status</th>
                      <th>Payment</th>
                      <th>Total</th>
                      <th>Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <div className="order-line-product">
                            <UiIcon name="receipt" />
                            <strong>{order.order_number}</strong>
                          </div>
                        </td>
                        <td>
                          <span className={`order-status-chip ${getOrderStatusTone(order.status)}`}>
                            <UiIcon name={getOrderStatusIcon(order.status)} />
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <span className={`payment-status-chip ${getPaymentStatusTone(order.payment_status)}`}>
                            <UiIcon name={getPaymentStatusIcon(order.payment_status)} />
                            {order.payment_status}
                          </span>
                        </td>
                        <td>{formatPKR(order.total_amount || 0)}</td>
                        <td>
                          <span className="order-date-cell">
                            <UiIcon name="calendar" />
                            {order.created_at ? new Date(order.created_at).toLocaleString() : "-"}
                          </span>
                        </td>
                        <td>
                          <Link to={`/orders/${order.id}`} className="order-details-link">
                            <UiIcon name="eye" />Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={6}>No orders yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {meta && (
                <div className="admin-pagination">
                  <button className="btn btn-soft" type="button" disabled={Number(meta.current_page || 1) <= 1} onClick={() => setPage((prev) => prev - 1)}>Previous</button>
                  <span>Page {meta.current_page || 1} / {meta.last_page || 1}</span>
                  <button className="btn btn-soft" type="button" disabled={Number(meta.current_page || 1) >= Number(meta.last_page || 1)} onClick={() => setPage((prev) => prev + 1)}>Next</button>
                </div>
              )}
            </article>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
