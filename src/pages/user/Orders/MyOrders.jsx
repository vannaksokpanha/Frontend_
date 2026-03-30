import { useNavigate } from 'react-router-dom';
import { useOrder } from '../../../context/OrderContext';
import OrderStatusBadge from '../../../component/orders/OrderStatusBadge';
import Button from '../../../component/common/Button';

const MyOrders = () => {
  const { orders } = useOrder();
  const navigate   = useNavigate();

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#3d2c1e', marginBottom: '1.5rem' }}>My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <p style={{ fontSize: '3rem', margin: 0 }}>📦</p>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', margin: '1rem 0' }}>You have no orders yet.</p>
          <Button variant="primary" onClick={() => navigate('/')}>Start Shopping</Button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[...orders].reverse().map(order => (
            <div key={order.id} style={{
              background: 'rgba(255,255,255,0.75)', borderRadius: '14px',
              padding: '1.2rem 1.5rem', display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}>
              <div>
                <p style={{ margin: 0, fontWeight: 700, color: '#3d2c1e' }}>Order #{order.id}</p>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#94a3b8' }}>{order.date}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <OrderStatusBadge status={order.status} />
                <span style={{ fontWeight: 700, color: '#e05c2e' }}>${Number(order.total).toFixed(2)}</span>
                <Button variant="outline" onClick={() => navigate(`/orders/${order.id}`)}>Track</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;