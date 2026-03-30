import { useState } from 'react';
import { useInventory } from '../../../context/InventoryContext';
import { useCart } from '../../../context/CartContext';
import ProductCard from '../../../component/products/ProductCard';
import CategoryFilter from '../../../component/products/CategoryFilter';
import SearchBar from '../../../component/common/SearchBar';
import Button from '../../../component/common/Button';
import './Shop.css';

const Shop = () => {
  const { products } = useInventory();
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
                          (product.description && product.description.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Shop</h1>
        <p>Discover our curated collection</p>
      </div>

      <div className="shop-filters">
        <SearchBar value={search} onChange={setSearch} placeholder="Search products..." />
        <CategoryFilter categories={categories} selected={selectedCategory} onChange={setSelectedCategory} />
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <p>No products found.</p>
        </div>
      )}
    </div>
  );
};

export default Shop;
