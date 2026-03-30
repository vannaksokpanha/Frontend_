import { createContext, useContext, useState, useEffect } from 'react';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 89.99, originalPrice: 119.99, stock: 25, description: 'Premium wireless headphones with noise cancellation.', category: 'Electronics' },
  { id: 2, name: 'Mechanical Keyboard', price: 129.99, originalPrice: null, stock: 8, description: 'Tactile mechanical switches with RGB backlight.', category: 'Electronics' },
  { id: 3, name: 'USB-C Hub', price: 39.99, originalPrice: 49.99, stock: 0, description: '7-in-1 USB-C hub with HDMI and SD card.', category: 'Accessories' },
  { id: 4, name: 'Laptop Stand', price: 59.99, originalPrice: null, stock: 50, description: 'Adjustable aluminum laptop stand.', category: 'Furniture' },
  { id: 5, name: 'Webcam 1080p', price: 74.99, originalPrice: 99.99, stock: 3, description: 'Full HD webcam with microphone.', category: 'Electronics' },
  { id: 6, name: 'Desk Lamp LED', price: 34.99, originalPrice: null, stock: 18, description: 'Touch-control LED desk lamp.', category: 'Furniture' },
  { id: 7, name: 'Cotton T-Shirt', price: 24.99, originalPrice: 39.99, stock: 45, description: '100% cotton, available in multiple colors.', category: 'Clothing' },
  { id: 8, name: 'Phone Case', price: 19.99, originalPrice: 29.99, stock: 32, description: 'Shockproof phone case.', category: 'Accessories' },
];

const MOCK_ORDERS = [
  { id: 1001, date: '2024-03-15', customerName: 'John Doe', total: 129.99, status: 'delivered', items: [{ name: 'Mechanical Keyboard', price: 129.99, qty: 1 }] },
  { id: 1002, date: '2024-03-18', customerName: 'Jane Smith', total: 89.99, status: 'shipped', items: [{ name: 'Wireless Headphones', price: 89.99, qty: 1 }] },
  { id: 1003, date: '2024-03-20', customerName: 'Alice Lee', total: 124.97, status: 'processing', items: [{ name: 'USB-C Hub', price: 39.99, qty: 1 }, { name: 'Phone Case', price: 19.99, qty: 2 }] },
];

const MOCK_CUSTOMERS = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', role: 'user' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '098-765-4321', role: 'user' },
  { id: 3, name: 'Alice Lee', email: 'alice@example.com', phone: '555-123-4567', role: 'user' },
];

const InventoryContext = createContext(null);

export const InventoryProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('inventory_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });
  
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('inventory_orders');
    return saved ? JSON.parse(saved) : MOCK_ORDERS;
  });
  
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('inventory_customers');
    return saved ? JSON.parse(saved) : MOCK_CUSTOMERS;
  });

  useEffect(() => {
    localStorage.setItem('inventory_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('inventory_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('inventory_customers', JSON.stringify(customers));
  }, [customers]);

  return (
    <InventoryContext.Provider value={{
      products, setProducts,
      orders, setOrders,
      customers, setCustomers,
    }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => useContext(InventoryContext);