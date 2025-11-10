// Seed script to add sample products to MongoDB
const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  { 
    title: 'Classic White Shirt', 
    price: 29.99, 
    description: 'A crisp white cotton shirt perfect for everyday wear. Features a button-down collar and long sleeves. Made from 100% premium cotton for maximum comfort.', 
    image: 'https://images.unsplash.com/photo-1602810318660-d2c46b750f88?w=400', 
    stock: 12 
  },
  { 
    title: 'Blue Denim Jeans', 
    price: 49.99, 
    description: 'Comfortable slim-fit denim jeans with a modern cut. Features five pockets and a zip fly. Durable construction that gets better with age.', 
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', 
    stock: 8 
  },
  { 
    title: 'Running Sneakers', 
    price: 79.99, 
    description: 'Lightweight running shoes with excellent cushioning and support. Breathable mesh upper and responsive foam midsole for all-day comfort.', 
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 
    stock: 5 
  },
  { 
    title: 'Leather Backpack', 
    price: 89.99, 
    description: 'Stylish genuine leather backpack with multiple compartments. Perfect for work or travel. Features padded laptop sleeve and adjustable straps.', 
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', 
    stock: 15 
  },
  { 
    title: 'Wireless Headphones', 
    price: 129.99, 
    description: 'Premium wireless headphones with active noise cancellation. 30-hour battery life and superior sound quality. Includes carrying case.', 
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 
    stock: 10 
  },
  { 
    title: 'Smart Watch', 
    price: 199.99, 
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Water-resistant with 7-day battery life.', 
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', 
    stock: 7 
  }
];

async function run(){
  const uri = process.env.MONGODB_URI;
  if(!uri){
    console.error('MONGODB_URI not set in .env');
    process.exit(1);
  }
  await mongoose.connect(uri);
  console.log('Connected to MongoDB, seeding...');
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products successfully.`);
  await mongoose.disconnect();
}

run().catch(err => { console.error(err); process.exit(1) });
