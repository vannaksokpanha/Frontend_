import Button from '../common/Button';
import { useNavigate } from 'react-router-dom';

const CartSummary = ({ subtotal, shipping, total }) => {
  const navigate = useNavigate();
  
  return (
    <div className="cart-summary" style={{
      background: 'rgba(255,255,255,0.75)',
      borderRadius: '16px',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
      <h3 style={{ margin: 0, color: '#3d2c1e' }}>Order Summary</h3>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#5a3e2b' }}>
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#5a3e2b' }}>
        <span>Shipping</span>
        <span>{shipping === 0 ? <span style={{ color: '#16a34a' }}>Free</span> : `$${shipping.toFixed(2)}`}</span>
      </div>
      
      <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0' }} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', color: '#e05c2e' }}>
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      
      <Button variant="primary" onClick={() => navigate('/checkout')}>Proceed to Checkout</Button>
    </div>
  );
};

export default CartSummary;