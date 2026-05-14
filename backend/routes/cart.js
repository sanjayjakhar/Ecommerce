const router = require('express').Router();
const Product = require('../models/Product');

router.post('/', async (req, res) => {
  try {
    const { items } = req.body;
    const validated = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product) {
        validated.push({
          productId: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          stock: product.stock,
          quantity: Math.min(item.quantity, product.stock),
        });
      }
    }

    res.json({ items: validated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
