const OrderActions = ({ orderId, onUpdateStatus }) => {
  return (
    <div className="order-actions">
      <button onClick={() => onUpdateStatus(orderId, 'processing')}>Process</button>
      <button onClick={() => onUpdateStatus(orderId, 'shipped')}>Ship</button>
      <button onClick={() => onUpdateStatus(orderId, 'delivered')}>Deliver</button>
    </div>
  );
};

export default OrderActions;