const CartIcon = ({ itemCount }) => {
  return (
    <div className="cart-icon">
      <span>🛒</span>
      {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
    </div>
  );
};

export default CartIcon;