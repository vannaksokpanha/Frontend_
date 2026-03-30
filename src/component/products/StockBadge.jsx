const StockBadge = ({ stock }) => {
  const status = stock > 10 ? "In Stock" : stock > 0 ? "Low Stock" : "Out of Stock";
  return <span className={`stock-badge ${status.toLowerCase().replace(' ', '-')}`}>{status}</span>;
};

export default StockBadge;