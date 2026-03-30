const OrderStatusBadge = ({ status }) => {
  return <span className={`order-status order-status-${status?.toLowerCase()}`}>{status}</span>;
};

export default OrderStatusBadge;