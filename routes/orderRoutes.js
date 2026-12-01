const express = require('express');
const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Product = require('../models/Product');
const handleError = require('../utils/handleError');

const router = express.Router();

// GET /api/orders - List all orders with populated customer & product info
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email phone')
      .populate('items.product', 'name sku price')
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    handleError(res, error);
  }
});

// GET /api/orders/:id - View order details and calculated totals
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name email phone address')
      .populate('items.product', 'name sku category price');
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    handleError(res, error);
  }
});

// POST /api/orders - Place a new order linked to a customer and products
router.post('/', async (req, res) => {
  try {
    const customerId = req.body.customerId || req.body.customer;
    const { items, notes } = req.body;

    if (!customerId) {
      return res.status(400).json({ error: 'customerId is required' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items must be a non-empty array' });
    }

    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const resolvedItems = [];
    const productsToUpdate = [];
    let totalAmount = 0;

    // Validate all products and stock before mutating inventory
    for (const entry of items) {
      const productId = entry.productId || entry.product;
      const quantity = Number(entry.quantity);

      if (!productId || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          error: 'Each item requires a valid productId and integer quantity >= 1',
        });
      }

      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ error: `Product not found: ${productId}` });
      }
      if (product.stock < quantity) {
        return res.status(400).json({
          error: `Insufficient stock for ${product.name} (available: ${product.stock}, requested: ${quantity})`,
        });
      }

      const subtotal = Number((product.price * quantity).toFixed(2));
      totalAmount = Number((totalAmount + subtotal).toFixed(2));

      resolvedItems.push({
        product: product._id,
        productName: product.name,
        quantity,
        unitPrice: product.price,
        subtotal,
      });
      productsToUpdate.push({ product, quantity });
    }

    // Deduct stock for each ordered product
    for (const { product, quantity } of productsToUpdate) {
      product.stock -= quantity;
      await product.save();
    }

    const order = await Order.create({
      customer: customer._id,
      items: resolvedItems,
      totalAmount,
      notes: notes || '',
    });

    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'name email phone')
      .populate('items.product', 'name sku price');

    res.status(201).json(populatedOrder);
  } catch (error) {
    handleError(res, error);
  }
});

// PATCH /api/orders/:id/status - Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('customer', 'name email phone')
      .populate('items.product', 'name sku price');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE /api/orders/:id - Delete an order
router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(200).json({ message: 'Order deleted successfully', order });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
