import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { removeFromCart } = useCart();
  if (!item || !item.id) return null;

  const price = Number(item.price ?? 0);
  const qty = Number(item.qty ?? 1);
  const total = (price * qty).toFixed(2);
  const hasImage = Boolean(item.image);

  return (
    <div className="cart-item">
      <div className="cart-item__info">
        {hasImage && (
          <div className="cart-item__thumb">
            <img src={item.image} alt={item.name ?? 'Cart item'} />
          </div>
        )}

        <div>
          <p className="cart-item__title">{item.name ?? 'Item'}</p>
          <p className="cart-item__meta">
            Qty: {qty} · ${price.toFixed(2)}
          </p>
          {item.variant && (
            <p className="cart-item__variant">
              Variant: <strong>{item.variant}</strong>
            </p>
          )}
        </div>
      </div>

      <div className="cart-item__actions">
        <span className="cart-item__totals">${total}</span>
        <button
          type="button"
          className="cart-item__remove"
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
