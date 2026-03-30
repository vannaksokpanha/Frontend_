import { useState, useEffect } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import './ProductForm.css';

const ProductForm = ({ initial, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    originalPrice: '',
    stock: '',
    description: '',
    category: 'Electronics'
  });

  useEffect(() => {
    if (initial) {
      setFormData({
        name: initial.name || '',
        price: initial.price || '',
        originalPrice: initial.originalPrice || '',
        stock: initial.stock || '',
        description: initial.description || '',
        category: initial.category || 'Electronics'
      });
    }
  }, [initial]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
      stock: parseInt(formData.stock)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <Input
        label="Product Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      
      <div className="form-row">
        <Input
          label="Price ($)"
          name="price"
          type="number"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <Input
          label="Original Price ($)"
          name="originalPrice"
          type="number"
          step="0.01"
          value={formData.originalPrice}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <Input
          label="Stock"
          name="stock"
          type="number"
          value={formData.stock}
          onChange={handleChange}
          required
        />
        <div className="form-group">
          <label className="input-label">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input-field"
          >
            <option value="Electronics">Electronics</option>
            <option value="Accessories">Accessories</option>
            <option value="Furniture">Furniture</option>
            <option value="Clothing">Clothing</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="input-label">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="input-field"
          rows="3"
        />
      </div>

      <div className="form-actions">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">Save</Button>
      </div>
    </form>
  );
};

export default ProductForm;