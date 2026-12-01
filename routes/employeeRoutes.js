const express = require('express');
const Employee = require('../models/Employee');
const handleError = require('../utils/handleError');

const router = express.Router();

// GET /api/employees - List all employees (supports ?role=... filter)
router.get('/', async (req, res) => {
  try {
    const filter = req.query.role ? { role: req.query.role } : {};
    const employees = await Employee.find(filter).sort({ createdAt: -1 });
    res.status(200).json(employees);
  } catch (error) {
    handleError(res, error);
  }
});

// GET /api/employees/:id - View a single employee
router.get('/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(200).json(employee);
  } catch (error) {
    handleError(res, error);
  }
});

// POST /api/employees - Add a new employee
router.post('/', async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json(employee);
  } catch (error) {
    handleError(res, error);
  }
});

// PUT /api/employees/:id - Update employee details
router.put('/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(200).json(employee);
  } catch (error) {
    handleError(res, error);
  }
});

// PATCH /api/employees/:id/role - Update employee role/department
router.patch('/:id/role', async (req, res) => {
  try {
    const { role, department, isActive } = req.body;
    const updates = {};
    if (role !== undefined) updates.role = role;
    if (department !== undefined) updates.department = department;
    if (isActive !== undefined) updates.isActive = isActive;

    const employee = await Employee.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(200).json(employee);
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE /api/employees/:id - Remove an employee
router.delete('/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(200).json({ message: 'Employee deleted successfully', employee });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
