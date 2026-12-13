require('dotenv').config();

const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');

const products = [
  {
    name: 'Classic Cotton Hoodie',
    description: 'Heavyweight brushed cotton hoodie with ribbed cuffs.',
    category: 'Apparel',
    price: 1899,
    imageUrl: 'https://placehold.co/400x300?text=Cotton+Hoodie',
    returnWindowDays: 14,
  },
  {
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Over-ear Bluetooth headphones with 30-hour battery life.',
    category: 'Electronics',
    price: 4999,
    imageUrl: 'https://placehold.co/400x300?text=Headphones',
    returnWindowDays: 7,
  },
  {
    name: 'Running Sneakers Pro',
    description: 'Lightweight mesh upper with responsive foam cushioning.',
    category: 'Footwear',
    price: 3499,
    imageUrl: 'https://placehold.co/400x300?text=Sneakers',
    returnWindowDays: 14,
  },
  {
    name: 'Stainless Steel Insulated Bottle',
    description: 'Double-wall vacuum insulated 750ml bottle.',
    category: 'Accessories',
    price: 799,
    imageUrl: 'https://placehold.co/400x300?text=Steel+Bottle',
    returnWindowDays: 10,
  },
  {
    name: 'Final Sale Gift Card',
    description: 'Digital gift card - non-returnable item.',
    category: 'Gift Cards',
    price: 1000,
    imageUrl: 'https://placehold.co/400x300?text=Gift+Card',
    returnWindowDays: 0,
  },
];

async function seed() {
  await connectDB();

  const adminEmail = 'admin@loopback.com';
  const admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    await User.create({
      name: 'LoopBack Admin',
      email: adminEmail,
      passwordHash: await bcrypt.hash('Admin@123', 10),
      role: 'admin',
    });
    console.log('Seeded admin: admin@loopback.com');
  }

  if (await Product.countDocuments() === 0) {
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
  }

  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
