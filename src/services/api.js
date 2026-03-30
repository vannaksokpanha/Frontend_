const BASE_URL = 'http://localhost:5000/api';

const api = {
  // Products
  getProducts: () => fetch(`${BASE_URL}/products`).then(r => r.json()),
  createProduct: (data) => fetch(`${BASE_URL}/products`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),

  // Orders
  getOrders: () => fetch(`${BASE_URL}/orders`).then(r => r.json()),

  // Customers
  getCustomers: () => fetch(`${BASE_URL}/customers`).then(r => r.json()),

  // Staff
  getStaff: () => fetch(`${BASE_URL}/staff`).then(r => r.json()),
};

export default api;