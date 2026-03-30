import { useInventory } from '../../../context/InventoryContext';
import OrderStatusBadge from '../../../component/orders/OrderStatusBadge';
import { useNavigate } from 'react-router-dom';

const StatBox = ({ label, value, icon, color }) => (
  <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: '14px', padding: '1.2rem 1.5rem',
    display: 'flex', alignItems: 'center', gap: '1rem' }}>
    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: color,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
      {icon}
    </div>
    <div>
      <p style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#3d2c1e' }}>{value}</p>
      <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>{label}</p>
    </div>
  </div>
);

const StaffDashboard = () => {
  const { products, orders } = useInventory();
  const navigate = useNavigate();

  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const lowStock      = products.filter(p => p.stock > 0 && p.stock <= 10).length;

  return (
    <div className="MainDash">
      <h1>Staff Dashboard</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '1rem' }}>
        <StatBox icon="📦" label="Total Products"  value={products.length}  color="rgba(255,153,102,0.2)" />
        <StatBox icon="🛒" label="Total Orders"    value={orders.length}    color="rgba(99,102,241,0.2)"  />
        <StatBox icon="⏳" label="Pending Orders"  value={pendingOrders}    color="rgba(245,158,11,0.2)"  />
        <StatBox icon="⚠️" label="Low Stock Items" value={lowStock}         color="rgba(239,68,68,0.15)"  />
      </div>

      {/* Recent orders */}
      <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: '14px', padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>Recent Orders</h2>
          <button onClick={() => navigate('/staff/orders')} style={{ background: 'none', border: 'none', color: '#e05c2e', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }}>View all →</button>
        </div>

        {orders.length === 0 ? (
          <p style={{ color: '#94a3b8', textAlign: 'center', padding: '1rem 0' }}>No orders yet.</p>
        ) : (
          [...orders].reverse().slice(0, 5).map(order => (
            <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '14px', color: '#3d2c1e' }}>Order #{order.id}</p>
                <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>{order.customerName ?? '—'}</p>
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

export default StaffDashboard;