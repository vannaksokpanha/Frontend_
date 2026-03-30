const CartDropdown = ({ items, onRemove }) => {
  return (
    <div className="cart-dropdown">
      {items?.map(item => (
        <div key={item.id}>
          <span>{item.name}</span>
          <button onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
};

export default CartDropdown;