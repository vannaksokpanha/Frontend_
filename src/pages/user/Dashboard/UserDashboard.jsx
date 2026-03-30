import { useAuth } from '../../../context/AuthContext';
import { useOrder } from '../../../context/OrderContext';
import { useCart } from '../../../context/CartContext';
import OrderStatusBadge from '../../../component/orders/OrderStatusBadge';
import { useNavigate } from 'react-router-dom';

const StatBox = ({ label, value, icon, color }) => (
  <div style={{ background: 'rgba(255,255,255,0.75)', borderRadius: '14px', padding: '1.5rem',
    display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
    <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: color,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', flexShrink: 0 }}>
      {icon}
    </div>
    <div>
      <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#3d2c1e' }}>{value}</p>
      <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>{label}</p>
    </div>
  </div>
);

const UserDashboard = () => {
  const { user }    = useAuth();
  const { orders }  = useOrder();
  const { totalItems } = useCart();
  const navigate    = useNavigate();

  const totalSpent = orders.reduce((s, o) => s + Number(o.total ?? 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
      {/* Welcome */}
      <div>
        <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700, color: '#3d2c1e' }}>
          Welcome back, {user?.name || user?.email || 'there'} 👋
        </h1>
        <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '14px' }}>Here's a summary of your activity.</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1rem' }}>
        <StatBox icon="📦" label="Total Orders"   value={orders.length}           color="rgba(255,153,102,0.15)" />
        <StatBox icon="💰" label="Total Spent"    value={`$${totalSpent.toFixed(2)}`} color="rgba(16,185,129,0.15)" />
        <StatBox icon="🛒" label="Items in Cart"  value={totalItems}               color="rgba(99,102,241,0.15)"  />
      </div>

      {/* Recent orders */}
      <div style={{ background: 'rgba(255,255,255,0.75)', borderRadius: '16px', padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#3d2c1e' }}>Recent Orders</h2>
          <button onClick={() => navigate('/orders')} style={{ background: 'none', border: 'none', color: '#e05c2e', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }}>View all →</button>
        </div>

        {orders.length === 0 ? (
          <p style={{ color: '#94a3b8', textAlign: 'center', padding: '1rem 0' }}>No orders yet.</p>
        ) : (
          [...orders].reverse().slice(0, 3).map(order => (
            <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '14px', color: '#3d2c1e' }}>Order #{order.id}</p>
                <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>{order.date}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <OrderStatusBadge status={order.status} />
                <span style={{ fontWeight: 700, color: '#e05c2e', fontSize: '14px' }}>${Number(order.total).toFixed(2)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserDashboard;