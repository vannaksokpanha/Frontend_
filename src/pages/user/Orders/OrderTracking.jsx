import { useParams, useNavigate } from 'react-router-dom';
import { useOrder } from '../../../context/OrderContext';
import OrderTimeline from '../../../component/orders/OrderTimeline';
import OrderStatusBadge from '../../../component/orders/OrderStatusBadge';
import Button from '../../../component/common/Button';

const OrderTracking = () => {
  const { id }    = useParams();
  const { orders } = useOrder();
  const navigate  = useNavigate();

  const order = orders.find(o => String(o.id) === String(id));

  if (!order) return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <p style={{ color: '#94a3b8' }}>Order not found.</p>
      <Button variant="primary" onClick={() => navigate('/orders')}>Back to Orders</Button>
    </div>
  );

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <button onClick={() => navigate('/orders')} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: '#5a3e2b', fontSize: '14px', marginBottom: '1.5rem',
        display: 'flex', alignItems: 'center', gap: '6px',
      }}>← Back to Orders</button>

      <div style={{ background: 'rgba(255,255,255,0.75)', borderRadius: '16px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: 0, color: '#3d2c1e' }}>Order #{order.id}</h2>
            <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '13px' }}>Placed on {order.date}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        {/* Timeline */}
        <OrderTimeline status={order.status} />

        {/* Items */}
        <div>
          <h3 style={{ margin: '0 0 0.8rem', color: '#3d2c1e', fontSize: '15px' }}>Items Ordered</h3>
          {(order.items ?? []).map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: '14px', color: '#5a3e2b' }}>
              <span>{item.name} × {item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Shipping address */}
        {order.shippingAddress && (
          <div>
            <h3 style={{ margin: '0 0 0.5rem', color: '#3d2c1e', fontSize: '15px' }}>Shipping To</h3>
            <p style={{ margin: 0, color: '#5a3e2b', fontSize: '14px', lineHeight: 1.7 }}>
              {order.shippingAddress.name}<br />
              {order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.zip}
            </p>
          </div>
        )}

        {/* Total */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', fontWeight: 700, fontSize: '1.1rem', color: '#e05c2e' }}>
          Total: ${Number(order.total).toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;