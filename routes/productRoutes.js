const express = require('express');
const Product = require('../models/Product');
const handleError = require('../utils/handleError');

const router = express.Router();

// GET /api/products - List all products (supports ?category=... filter)
router.get('/', async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    handleError(res, error);
  }
});

// GET /api/products/:id - View a single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    handleError(res, error);
  }
});

// POST /api/products - Add a new product
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    handleError(res, error);
  }
});

// PUT /api/products/:id - Update product fields
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    handleError(res, error);
  }
});

// PATCH /api/products/:id/inventory - Set exact stock or adjust by delta
router.patch('/:id/inventory', async (req, res) => {
  try {
    const { stock, delta } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (typeof stock === 'number') {
      if (stock < 0) {
        return res.status(400).json({ error: 'Stock cannot be negative' });
      }
      product.stock = stock;
    } else if (typeof delta === 'number') {
      const nextStock = product.stock + delta;
      if (nextStock < 0) {
        return res.status(400).json({ error: 'Insufficient stock for adjustment' });
      }
      product.stock = nextStock;
    } else {
      return res.status(400).json({ error: 'Provide either numeric stock or delta' });
    }

    await product.save();
    res.status(200).json(product);
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE /api/products/:id - Remove a product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json({ message: 'Product deleted successfully', product });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
