const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static images for demo
app.use('/images', express.static(path.join(__dirname, 'images')));

// In-memory fallback products
const fallbackProducts = [
  { _id: '1', title: 'Classic White Shirt', price: 29.99, description: 'A crisp white cotton shirt perfect for everyday wear. Features a button-down collar and long sleeves.', image: 'https://images.unsplash.com/photo-1602810318660-d2c46b750f88?w=400', stock: 12 },
  { _id: '2', title: 'Blue Denim Jeans', price: 49.99, description: 'Comfortable slim-fit denim jeans with a modern cut. Features five pockets and a zip fly.', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', stock: 8 },
  { _id: '3', title: 'Running Sneakers', price: 79.99, description: 'Lightweight running shoes with excellent cushioning and support. Breathable mesh upper.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 5 },
  { _id: '4', title: 'Leather Backpack', price: 89.99, description: 'Stylish genuine leather backpack with multiple compartments. Perfect for work or travel.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 15 },
  { _id: '5', title: 'Wireless Headphones', price: 129.99, description: 'Premium wireless headphones with active noise cancellation. 30-hour battery life.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 10 },
  { _id: '6', title: 'Smart Watch', price: 199.99, description: 'Feature-rich smartwatch with fitness tracking and heart rate monitor. Water-resistant.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 7 }
];

async function getProducts(){
  if(mongoose.connection.readyState === 1){
    return Product.find().lean();
  }
  return fallbackProducts;
}

async function getProductById(id){
  if(mongoose.connection.readyState === 1){
    return Product.findById(id).lean();
  }
  return fallbackProducts.find(p => p._id === id);
}

app.get('/api/products', async (req, res) => {
  const items = await getProducts();
  res.json(items);
});

app.get('/api/products/:id', async (req, res) => {
  const p = await getProductById(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

const port = process.env.PORT || 4000;

async function start(){
  const uri = process.env.MONGODB_URI;
  if(uri){
    try{
      await mongoose.connect(uri, { dbName: process.env.MONGODB_DB_NAME || undefined });
      console.log('Connected to MongoDB Atlas');
    }catch(err){
      console.error('MongoDB connection error, falling back to in-memory data', err.message);
    }
  } else {
    console.log('No MONGODB_URI provided; using in-memory data');
  }

  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
}

start();
