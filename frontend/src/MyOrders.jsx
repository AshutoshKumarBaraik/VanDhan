import React, { useState, useEffect } from 'react';

function MyOrders({ user, onBack }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(`orders_${user.id}`);
    if (saved) setOrders(JSON.parse(saved));
  }, [user.id]);

  return (
    <div className="my-orders-container">
      <div className="section-header-ritual">
        <button className="minimal-back-link" onClick={onBack}>‹ BACK</button>
        <h2 className="luxury-title-serif">MY HARVEST HISTORY</h2>
      </div>

      {orders.length === 0 ? (
        <p className="empty-msg">No rituals performed yet.</p>
      ) : (
        <div className="orders-stack">
          {orders.map((order, idx) => (
            <div key={idx} className="order-history-card">
              <div className="oh-header">
                <span>{order.date}</span>
                <span className="status-tag">{order.status}</span>
              </div>
              <div className="oh-body">
                <p>Order <strong>{order.orderId}</strong> • {order.items.length} Items</p>
                <p className="oh-price">₹{order.total.toLocaleString('en-IN')}.00 paid via {order.paymentMode}</p>
              </div>
              <p className="trk-text">Tracking: {order.trackingId}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;