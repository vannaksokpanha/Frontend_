import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useOrder } from '../../../context/OrderContext';
import { useAuth } from '../../../context/AuthContext';
import Input from '../../../component/common/Input';
import Button from '../../../component/common/Button';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { createOrder } = useOrder();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: user?.email ?? '', address: '', city: '', zip: '' });
  const [placed, setPlaced] = useState(false);

  const shipping = totalPrice > 50 ? 0 : 5.99;
  const total    = totalPrice + shipping;

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    createOrder({ items: cartItems, total, shippingAddress: form, customerName: form.name, date: new Date().toLocaleDateString() });
    clearCart();
    setPlaced(true);
    setTimeout(() => navigate('/orders'), 2500);
  };

  if (placed) return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <p style={{ fontSize: '4rem', margin: 0 }}>🎉</p>
      <h2 style={{ color: '#16a34a', margin: '1rem 0 0.5rem' }}>Order Placed!</h2>
      <p style={{ color: '#5a3e2b' }}>Redirecting you to your orders...</p>
    </div>
  );

  if (cartItems.length === 0) return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <p style={{ color: '#94a3b8' }}>Nothing in your cart.</p>
      <Button variant="primary" onClick={() => navigate('/')}>Go Shopping</Button>
    </div>
  );

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#3d2c1e', marginBottom: '1.5rem' }}>Checkout</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
        {/* Form */}
        <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.75)', borderRadius: '16px', padding: '1.8rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#3d2c1e' }}>Shipping Details</h3>
          <Input label="Full Name"    name="name"    value={form.name}    onChange={handleChange} required placeholder="John Doe" />
          <Input label="Email"        name="email"   value={form.email}   onChange={handleChange} required type="email" placeholder="you@email.com" />
          <Input label="Address"      name="address" value={form.address} onChange={handleChange} required placeholder="123 Main St" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input label="City" name="city" value={form.city} onChange={handleChange} required placeholder="Phnom Penh" />
            <Input label="ZIP"  name="zip"  value={form.zip}  onChange={handleChange} required placeholder="12000" />
          </div>
          <Button type="submit" variant="primary">Place Order</Button>
        </form>

        {/* Summary */}
        <div style={{ background: 'rgba(255,255,255,0.75)', borderRadius: '16px', padding: '1.8rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#3d2c1e' }}>Order Summary</h3>
          {cartItems.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#5a3e2b' }}>
              <span>{item.name} × {item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#5a3e2b' }}>
            <span>Shipping</span>
            <span>{shipping === 0 ? <span style={{ color: '#16a34a' }}>Free</span> : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', color: '#3d2c1e' }}>
            <span>Total</span><span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;