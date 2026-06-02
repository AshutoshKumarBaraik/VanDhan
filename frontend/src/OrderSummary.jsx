import React from 'react';

function OrderSummary({ order, onContinue }) {
  return (
    <div className="luxury-summary-container">
      <div className="summary-card-ritual">
        <i className="fa-solid fa-circle-check" style={{color: '#d1c0a8', fontSize: '3rem', marginBottom: '20px'}}></i>
        <h2 className="luxury-title-serif">RITUAL COMPLETE</h2>
        <p className="subtitle-premium">Your forest produce has been reserved.</p>

        <div className="summary-ids-row">
          <div><span>ORDER ID</span><strong>{order.orderId}</strong></div>
          <div><span>TRACKING ID</span><strong>{order.trackingId}</strong></div>
        </div>

        <div className="summary-details-list">
          {order.items.map(item => (
            <div key={item.id} className="sum-item-row">
              <span>{item.name} (x{item.quantity})</span>
              <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
          ))}
          <hr />
          <div className="sum-item-row final-total">
            <strong>TOTAL PAID ({order.paymentMode})</strong>
            <strong>₹{order.total.toLocaleString('en-IN')}.00</strong>
          </div>
        </div>

        <button className="final-ritual-btn" onClick={onContinue}>RETURN TO SHOP ›</button>
      </div>
    </div>
  );
}

export default OrderSummary;