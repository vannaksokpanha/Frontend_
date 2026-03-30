import { useState } from 'react';
import { useInventory } from '../../../context/InventoryContext';
import ProductTable from '../../../component/products/ProductTable';
import ProductForm from '../../../component/products/ProductForm';
import Modal from '../../../component/common/Modal';
import SearchBar from '../../../component/common/SearchBar';
import Button from '../../../component/common/Button';
import ConfirmDialog from '../../../component/common/ConfirmDialog';

const AdminProducts = () => {
  const { products, setProducts } = useInventory();
  const [search,    setSearch]    = useState('');
  const [modal,     setModal]     = useState(null); // null | 'add' | 'edit'
  const [editing,   setEditing]   = useState(null);
  const [deleteId,  setDeleteId]  = useState(null);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (data) => {
    setProducts(prev => [...prev, { ...data, id: Date.now() }]);
    setModal(null);
  };

  const handleEdit = (data) => {
    setProducts(prev => prev.map(p => p.id === editing.id ? { ...p, ...data } : p));
    setModal(null);
    setEditing(null);
  };

  const handleDelete = () => {
    setProducts(prev => prev.filter(p => p.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="MainDash">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <h1>Products</h1>
        <Button variant="primary" onClick={() => setModal('add')}>+ Add Product</Button>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search products..." />

      <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: '14px', padding: '1rem', overflowX: 'auto' }}>
        <ProductTable
          products={filtered}
          onEdit={(p) => { setEditing(p); setModal('edit'); }}
          onDelete={(id) => setDeleteId(id)}
        />
      </div>

      {/* Add modal */}
      <Modal isOpen={modal === 'add'} onClose={() => setModal(null)} title="Add Product">
        <ProductForm onSubmit={handleAdd} onCancel={() => setModal(null)} />
      </Modal>

      {/* Edit modal */}
      <Modal isOpen={modal === 'edit'} onClose={() => { setModal(null); setEditing(null); }} title="Edit Product">
        <ProductForm initial={editing} onSubmit={handleEdit} onCancel={() => { setModal(null); setEditing(null); }} />
      </Modal>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={!!deleteId}
        message="Are you sure you want to delete this product? This cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default AdminProducts;