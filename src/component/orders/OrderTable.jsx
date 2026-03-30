import Button from '../common/Button';
import OrderStatusBadge from './OrderStatusBadge';

const OrderTable = ({ orders, onView }) => {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ background: 'rgba(255,153,102,0.15)', textAlign: 'left' }}>
          <th style={{ padding: '12px' }}>Order ID</th>
          <th style={{ padding: '12px' }}>Date</th>
          <th style={{ padding: '12px' }}>Customer</th>
          <th style={{ padding: '12px' }}>Total</th>
          <th style={{ padding: '12px' }}>Status</th>
          <th style={{ padding: '12px' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {orders?.map(order => (
          <tr key={order.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
            <td style={{ padding: '12px' }}>#{order.id}</td>
            <td style={{ padding: '12px' }}>{order.date}</td>
            <td style={{ padding: '12px' }}>{order.customerName || '-'}</td>
            <td style={{ padding: '12px' }}>${Number(order.total).toFixed(2)}</td>
            <td style={{ padding: '12px' }}>
              <OrderStatusBadge status={order.status} />
            </td>
            <td style={{ padding: '12px' }}>
              <Button variant="outline" onClick={() => onView(order)}>View</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default OrderTable;