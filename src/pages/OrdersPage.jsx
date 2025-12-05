// src/pages/OrdersPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const currency = (n) =>
  n?.toLocaleString("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
  }) || "₱0.00";

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem("orders_v1") || "[]");
  } catch (e) {
    return [];
  }
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setOrders(loadOrders());
  }, []);

  function showDetail(o) {
    setSelected(o);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearOrders() {
    if (!confirm("Clear saved order history? This cannot be undone.")) return;
    localStorage.removeItem("orders_v1");
    setOrders([]);
    setSelected(null);
  }

  return (
    <div className="orders-page container-compact mt-4">
      {/* Header */}
      <div className="orders-header d-flex justify-content-between align-items-center">
        <div>
          <h3 className="mb-1">Your orders</h3>
          <p className="orders-subtitle">
            View your previous purchases and track the details of every order.
          </p>
        </div>
        <div className="text-end">
          <div className="small-muted">{orders.length} saved</div>
          {orders.length > 0 && (
            <button className="btn-orders-clear mt-1" onClick={clearOrders}>
            Clear history
            </button>

          )}
        </div>
      </div>

      {/* Empty state */}
      {orders.length === 0 ? (
          <div className="orders-empty mt-3">
          <div className="orders-empty-icon">🧾</div>
          <h4 className="orders-empty-title">No orders yet</h4>
          <p className="orders-empty-text">
            When you place your first order, it will appear here with full
            details so you can review it anytime.
          </p>
          <div className="orders-empty-actions">
            <button
              className="btn-empty-primary"
              onClick={() => navigate("/shop")}
            >
              Browse products
            </button>
          </div>
        </div>
      ) : (
        // Has orders
        <div className="row mt-3 g-3 orders-layout">
          <div className="col-lg-7">
            {orders.map((o) => (
              <div
                key={o.id}
                className={`card-premium p-3 mb-3 orders-list-item ${
                  selected?.id === o.id ? "orders-list-item-active" : ""
                }`}
                onClick={() => showDetail(o)}
              >

                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="orders-id">{o.id}</div>
                    <div className="small-muted mt-1">
                      {new Date(o.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div className="muted" style={{ fontSize: 12 }}>
                      Total
                    </div>
                    <div className="orders-total">
                      {currency(o.totals?.total ?? 0)}
                    </div>
                  </div>
                </div>
                <div className="muted small mt-2">
                  {o.items?.length ?? 0} item(s)
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-5">
            <div className="card-premium p-3 orders-detail-card">

              {selected ? (
                <>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <div className="orders-id">{selected.id}</div>
                      <div className="small-muted">
                        {new Date(selected.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <button
                      className="btn btn-outline-light btn-sm"
                      onClick={() => setSelected(null)}
                    >
                      Close
                    </button>
                  </div>

                  <div className="mt-3">
                    <div className="small-muted">Shipping</div>
                    <div className="mt-1">{selected.shipping?.name}</div>
                    <div className="muted small">
                      {selected.shipping?.address}
                    </div>
                    {selected.shipping?.phone && (
                      <div className="muted small">
                        {selected.shipping.phone}
                      </div>
                    )}
                  </div>

                  <div className="mt-3">
                    <div className="small-muted mb-1">Items</div>
                    <ul className="orders-items-list">
                      {(selected.items || []).map((it) => (
                        <li key={it.id} className="orders-item">
                          <div className="orders-item-main">
                            <img
                              src={it.img}
                              alt={it.title}
                              className="orders-item-img"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src =
                                  "https://picsum.photos/80/80?blur=6";
                              }}
                            />
                            <div>
                              <div className="orders-item-title">
                                {it.title}
                              </div>
                              <div className="muted small">Qty {it.qty}</div>
                            </div>
                          </div>
                          <div className="orders-item-price">
                            {currency(it.price * it.qty)}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="orders-totals mt-3 pt-2">
                    <div className="d-flex justify-content-between">
                      <div className="muted">Subtotal</div>
                      <div>{currency(selected.totals?.subtotal ?? 0)}</div>
                    </div>
                    <div className="d-flex justify-content-between">
                      <div className="muted">Shipping</div>
                      <div>{currency(selected.totals?.shipping ?? 0)}</div>
                    </div>
                    <div className="d-flex justify-content-between orders-totals-final">
                      <div>Total</div>
                      <div>{currency(selected.totals?.total ?? 0)}</div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="muted">
                    Select an order from the list to view full details.
                  </div>
                  <div className="mt-3 d-flex gap-2">
                    <button
                      className="btn btn-outline-light"
                      onClick={() => navigate("/shop")}
                    >
                      Continue shopping
                    </button>
                    <button className="btn-orders-clear" onClick={clearOrders}>
                      Clear history
                     </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
