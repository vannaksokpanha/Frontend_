import { useState } from 'react';
import { useInventory } from '../../../context/InventoryContext';
import SearchBar from '../../../component/common/SearchBar';
import ConfirmDialog from '../../../component/common/ConfirmDialog';
import Button from '../../../component/common/Button';

const AdminCustomers = () => {
  const { customers, setCustomers } = useInventory();
  const [search,    setSearch]      = useState('');
  const [deleteId,  setDeleteId]    = useState(null);

  const filtered = customers.filter(c =>
    (c.name ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (c.email ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = () => {
    setCustomers(prev => prev.filter(c => c.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="MainDash">
      <h1>Customers</h1>

      <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email..." />

      <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: '14px', padding: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: 'rgba(255,153,102,0.15)', textAlign: 'left' }}>
              {['ID', 'Name', 'Email', 'Phone', 'Role', 'Actions'].map(h => (
                <th key={h} style={{ padding: '0.75rem 1rem', color: '#5a3e2b', fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>No customers found.</td></tr>
            ) : (
              filtered.map((c, i) => (
                <tr key={c.id ?? i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.75rem 1rem', color: '#94a3b8' }}>#{c.id}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%',
                        background: 'linear-gradient(135deg,#ff9966,#ff6b35)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontWeight: 700, fontSize: '13px', flexShrink: 0 }}>
                        {(c.name || 'U')[0].toUpperCase()}
                      </div>
                      <span style={{ fontWeight: 500 }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', color: '#475569' }}>{c.email}</td>
                  <td style={{ padding: '0.75rem 1rem', color: '#475569' }}>{c.phone ?? '—'}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ fontSize: '12px', background: '#dbeafe', color: '#2563eb',
                      padding: '2px 8px', borderRadius: '10px', fontWeight: 600, textTransform: 'capitalize' }}>
                      {c.role ?? 'user'}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <Button variant="danger" onClick={() => setDeleteId(c.id)}>Delete</Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        isOpen={!!deleteId}
        message="Delete this customer? This cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default AdminCustomers;
