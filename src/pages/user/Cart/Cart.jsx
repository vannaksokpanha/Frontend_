import { useCart } from '../../../context/CartContext';
import CartItem from '../../../component/cart/CartItem';
import CartSummary from '../../../component/cart/CartSummary';
import Button from '../../../component/common/Button';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#3d2c1e', marginBottom: '1.5rem' }}>
        🛒 Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <p style={{ fontSize: '4rem', margin: 0 }}>🛒</p>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', margin: '1rem 0' }}>Your cart is empty.</p>
          <Button variant="primary" onClick={() => navigate('/')}>Continue Shopping</Button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', alignItems: 'start' }}>
          {/* Items */}
          <div>
            {cartItems.map(item => <CartItem key={item.id} item={item} />)}
          </div>
          {/* Summary */}
          <CartSummary />
        </div>
      )}
    </div>
  );
};

export default Cart;