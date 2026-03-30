import './PriceTag.css'
const PriceTag = ({ price, originalPrice }) => {
  return (
    <div className="price-tag">
      <span className="current-price">${Number(price).toFixed(2)}</span>
      {originalPrice && (
        <span className="original-price">${Number(originalPrice).toFixed(2)}</span>
      )}
    </div>
  );
};

export default PriceTag;