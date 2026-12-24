
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Bakery Products
const bakeryItems = [
  {
    id: 1,
    name: 'Belgian Chocolate Truffle Cake',
    category: 'Cakes',
    price: 899,
    tag: 'Eggless • 1 Kg',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600'
  },
  {
    id: 2,
    name: 'Red Velvet Cream Cheese Cake',
    category: 'Cakes',
    price: 949,
    tag: 'Bestseller • 1 Kg',
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600'
  },
  {
    id: 3,
    name: 'Fresh Strawberry Shortcake',
    category: 'Cakes',
    price: 799,
    tag: 'Eggless • Fresh Fruit',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600'
  },
  {
    id: 4,
    name: 'Salted Caramel Cupcakes (Box of 4)',
    category: 'Cupcakes',
    price: 349,
    tag: 'Eggless • 4 Pcs',
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600'
  },
  {
    id: 5,
    name: 'Blueberry Cheesecake Slice',
    category: 'Pastries',
    price: 229,
    tag: 'Cold Set • Rich Cream',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600'
  },
  {
    id: 6,
    name: 'Butter Croissant & Pain au Chocolat',
    category: 'Pastries',
    price: 279,
    tag: 'Freshly Baked • 2 Pcs',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600'
  }
];

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Crumb & Co. Backend is running!'
  });
});

// Get All Bakery Products
app.get('/api/cakes', (req, res) => {
  res.json(bakeryItems);
});

// Place Cake Order
app.post('/api/orders', (req, res) => {
  const { items, cakeMessage, total } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      message: 'Your bakery box is empty!'
    });
  }

  res.json({
    message: 'Your cake order has been placed successfully!',
    items,
    cakeMessage,
    total
  });
});

// Start Backend Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
