import { useNavigate } from 'react-router-dom';
import PriceTag from './PriceTag';
import StockBadge from './StockBadge';
import Button from '../common/Button';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <div className="product-card" onClick={handleClick}>
      <div className="product-card-image">
        {product.category === 'Electronics' && '📱'}
        {product.category === 'Accessories' && '🔌'}
        {product.category === 'Furniture' && '🪑'}
        {product.category === 'Clothing' && '👕'}
      </div>
      <div className="product-card-content">
        <h3 className="product-card-title">{product.name}</h3>
        <div className="product-card-price">
          <PriceTag price={product.price} originalPrice={product.originalPrice} />
        </div>
        <StockBadge stock={product.stock} />
        <div className="product-card-actions">
          <Button 
            variant="primary" 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;