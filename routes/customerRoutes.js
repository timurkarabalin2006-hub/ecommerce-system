const express = require('express');
const Customer = require('../models/Customer');
const handleError = require('../utils/handleError');

const router = express.Router();

// GET /api/customers - List all customers
router.get('/', async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (error) {
    handleError(res, error);
  }
});

// GET /api/customers/:id - View a single customer by ID
router.get('/:id', async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.status(200).json(customer);
  } catch (error) {
    handleError(res, error);
  }
});

// POST /api/customers - Add a new customer
router.post('/', async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (error) {
    handleError(res, error);
  }
});

// PUT /api/customers/:id - Update customer details
router.put('/:id', async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.status(200).json(customer);
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE /api/customers/:id - Delete a customer record
router.delete('/:id', async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.status(200).json({ message: 'Customer deleted successfully', customer });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
