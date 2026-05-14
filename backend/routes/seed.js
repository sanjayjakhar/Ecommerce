const router = require('express').Router();
const Product = require('../models/Product');
const User = require('../models/User');

const products = [
  { name: 'Wireless Bluetooth Headphones', description: 'Premium sound quality with 30-hour battery life, active noise cancellation, and comfortable over-ear design.', price: 79.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', category: 'Electronics', stock: 50, rating: 4.5, reviews: 128 },
  { name: 'Smart Watch Series 5', description: 'Advanced fitness tracking, heart rate monitor, GPS, and 7-day battery life. Compatible with iOS and Android.', price: 199.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', category: 'Electronics', stock: 30, rating: 4.3, reviews: 87 },
  { name: 'Running Shoes Pro', description: 'Lightweight and breathable running shoes with advanced cushioning technology for maximum comfort.', price: 89.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', category: 'Footwear', stock: 45, rating: 4.6, reviews: 203 },
  { name: 'Leather Wallet Slim', description: 'Premium genuine leather slim wallet with RFID protection. Holds up to 12 cards.', price: 34.99, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', category: 'Accessories', stock: 100, rating: 4.2, reviews: 65 },
  { name: 'Laptop Stand Aluminum', description: 'Adjustable aluminum laptop stand for better ergonomics. Compatible with all laptops 10-17 inches.', price: 49.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', category: 'Electronics', stock: 60, rating: 4.4, reviews: 142 },
  { name: 'Cotton T-Shirt Classic', description: '100% organic cotton t-shirt. Soft, breathable, and durable. Available in multiple colors.', price: 24.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', category: 'Clothing', stock: 200, rating: 4.1, reviews: 312 },
  { name: 'Stainless Steel Water Bottle', description: 'Double-wall insulated water bottle. Keeps drinks cold 24 hours or hot 12 hours. BPA-free.', price: 29.99, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', category: 'Sports', stock: 80, rating: 4.7, reviews: 189 },
  { name: 'Wireless Charging Pad', description: 'Fast wireless charging pad compatible with all Qi-enabled devices. LED indicator light.', price: 19.99, image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400', category: 'Electronics', stock: 75, rating: 4.0, reviews: 94 },
  { name: 'Yoga Mat Premium', description: 'Non-slip eco-friendly yoga mat with alignment lines. 6mm thickness for joint support.', price: 44.99, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', category: 'Sports', stock: 40, rating: 4.5, reviews: 156 },
  { name: 'Sunglasses Polarized', description: 'UV400 polarized sunglasses with lightweight frame. Perfect for outdoor activities.', price: 54.99, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', category: 'Accessories', stock: 55, rating: 4.3, reviews: 78 },
  { name: 'Denim Jacket Classic', description: 'Classic denim jacket with a modern fit. Durable construction and timeless style.', price: 69.99, image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400', category: 'Clothing', stock: 35, rating: 4.2, reviews: 45 },
  { name: 'Coffee Maker Drip', description: 'Programmable 12-cup drip coffee maker with built-in grinder and thermal carafe.', price: 89.99, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', category: 'Home & Kitchen', stock: 25, rating: 4.6, reviews: 267 },
  { name: 'Mechanical Keyboard RGB', description: 'Compact mechanical keyboard with RGB backlight and tactile switches. USB-C connection.', price: 109.99, image: 'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=400', category: 'Electronics', stock: 20, rating: 4.8, reviews: 334 },
];

router.get('/', async (req, res) => {
  try {
    await Product.deleteMany({});
    await User.deleteMany({ email: 'sanjay@shopnow.com' });
    await Product.insertMany(products);
    await User.create({ name: 'Sanjay', email: 'sanjay@shopnow.com', password: 'Sanjay' });
    res.json({ message: 'Database seeded! Demo: sanjay@shopnow.com / Sanjay' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
