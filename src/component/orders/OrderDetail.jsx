const OrderDetail = ({ order }) => {
  return (
    <div className="order-detail">
      <h3>Order #{order?.id}</h3>
      <p>Status: {order?.status}</p>
    </div>
  );
};

export default OrderDetail;