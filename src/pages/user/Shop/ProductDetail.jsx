import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import PriceTag from '../../../component/products/PriceTag';
import StockBadge from '../../../component/products/StockBadge';
import Button from '../../../component/common/Button';

// Mock — replace with API fetch using `id`
const MOCK_PRODUCTS = [
  { id: 1, name: 'Wireless Headphones',  price: 89.99,  originalPrice: 119.99, stock: 25, description: 'Premium wireless headphones with noise cancellation and 30hr battery life.' },
  { id: 2, name: 'Mechanical Keyboard',  price: 129.99, originalPrice: null,   stock: 8,  description: 'Tactile mechanical switches with RGB backlight and compact TKL layout.' },
  { id: 3, name: 'USB-C Hub',            price: 39.99,  originalPrice: 49.99,  stock: 0,  description: '7-in-1 USB-C hub with HDMI, SD card, and 100W PD charging.' },
  { id: 4, name: 'Laptop Stand',         price: 59.99,  originalPrice: null,   stock: 50, description: 'Adjustable aluminum laptop stand for better posture and airflow.' },
  { id: 5, name: 'Webcam 1080p',         price: 74.99,  originalPrice: 99.99,  stock: 3,  description: 'Full HD webcam with built-in microphone and auto light correction.' },
  { id: 6, name: 'Desk Lamp LED',        price: 34.99,  originalPrice: null,   stock: 18, description: 'Touch-control LED desk lamp with 5 brightness levels and USB charging port.' },
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = MOCK_PRODUCTS.find(p => p.id === Number(id));

  if (!product) return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>Product not found.</p>
      <Button variant="primary" onClick={() => navigate('/')}>Back to Shop</Button>
    </div>
  );

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Back */}
      <button onClick={() => navigate(-1)} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: '#5a3e2b', fontSize: '14px', marginBottom: '1.5rem',
        display: 'flex', alignItems: 'center', gap: '6px',
      }}>
        ← Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', background: 'rgba(255,255,255,0.7)',
        borderRadius: '20px', padding: '2rem', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>

        {/* Image */}
        <div style={{ background: '#f1f5f9', borderRadius: '14px', minHeight: '300px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '6rem' }}>
          📦
        </div>

        {/* Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.6rem', color: '#3d2c1e' }}>{product.name}</h1>

          <PriceTag price={product.price} originalPrice={product.originalPrice} />
          <StockBadge stock={product.stock} />

          <p style={{ color: '#475569', lineHeight: 1.7, margin: 0 }}>{product.description}</p>

          {/* Qty selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 600, color: '#5a3e2b' }}>Qty:</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))}
                style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #e2e8f0',
                  background: 'white', cursor: 'pointer', fontWeight: 700, fontSize: '18px' }}>−</button>
              <span style={{ minWidth: '28px', textAlign: 'center', fontWeight: 700, fontSize: '16px' }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}
                style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #e2e8f0',
                  background: 'white', cursor: 'pointer', fontWeight: 700, fontSize: '18px' }}>+</button>
            </div>
          </div>

          <Button
            variant="primary"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {added ? '✓ Added!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;