import Button from '../common/Button';
import PriceTag from './PriceTag';
import StockBadge from './StockBadge';

const ProductTable = ({ products, onEdit, onDelete }) => {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ background: 'rgba(255,153,102,0.15)', textAlign: 'left' }}>
          <th style={{ padding: '12px' }}>Product</th>
          <th style={{ padding: '12px' }}>Price</th>
          <th style={{ padding: '12px' }}>Stock</th>
          <th style={{ padding: '12px' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products?.map(product => (
          <tr key={product.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
            <td style={{ padding: '12px' }}>
              <div>
                <strong>{product.name}</strong>
                {product.description && (
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>{product.description.slice(0, 50)}</div>
                )}
              </div>
            </td>
            <td style={{ padding: '12px' }}>
              <PriceTag price={product.price} originalPrice={product.originalPrice} />
            </td>
            <td style={{ padding: '12px' }}>
              <StockBadge stock={product.stock} />
            </td>
            <td style={{ padding: '12px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                {onEdit && (
                  <Button variant="outline" onClick={() => onEdit(product)}>Edit</Button>
                )}
                {onDelete && (
                  <Button variant="danger" onClick={() => onDelete(product.id)}>Delete</Button>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;