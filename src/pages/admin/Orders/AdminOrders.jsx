import { useState } from 'react';
import { useInventory } from '../../../context/InventoryContext';
import OrderTable from '../../../component/orders/OrderTable';
import OrderStatusBadge from '../../../component/orders/OrderStatusBadge';
import OrderTimeline from '../../../component/orders/OrderTimeline';
import Modal from '../../../component/common/Modal';
import SearchBar from '../../../component/common/SearchBar';
import Button from '../../../component/common/Button';

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
  const { orders, setOrders } = useInventory();
  const [search,  setSearch]  = useState('');
  const [viewing, setViewing] = useState(null);

  const filtered = orders.filter(o =>
    String(o.id).includes(search) ||
    (o.customerName ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    if (viewing?.id === id) setViewing(prev => ({ ...prev, status }));
  };

  return (
    <div className="MainDash">
      <h1>Orders</h1>

      <SearchBar value={search} onChange={setSearch} placeholder="Search by order ID or customer..." />

      <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: '14px', padding: '1rem', overflowX: 'auto' }}>
        <OrderTable orders={filtered} onView={setViewing} />
      </div>

      {/* Order detail modal */}
      <Modal isOpen={!!viewing} onClose={() => setViewing(null)} title={`Order #${viewing?.id}`}>
        {viewing && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <OrderTimeline status={viewing.status} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, color: '#5a3e2b', fontSize: '14px' }}>Update status:</span>
              {STATUSES.map(s => (
                <button key={s} onClick={() => updateStatus(viewing.id, s)}
                  style={{
                    padding: '4px 12px', borderRadius: '20px', border: 'none', cursor: 'pointer',
                    fontSize: '12px', fontWeight: 600,
                    background: viewing.status === s ? '#ff9966' : '#f1f5f9',
                    color: viewing.status === s ? 'white' : '#5a3e2b',
                    textTransform: 'capitalize',
                  }}>
                  {s}
                </button>
              ))}
            </div>

            <div>
              <p style={{ margin: '0 0 8px', fontWeight: 600, color: '#3d2c1e', fontSize: '14px' }}>Items</p>
              {(viewing.items ?? []).map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px',
                  color: '#5a3e2b', padding: '6px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span>{item.name} × {item.qty}</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#e05c2e' }}>
              <span>Total</span><span>${Number(viewing.total).toFixed(2)}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminOrders;