const mongoose = require('mongoose');

/**
 * Employee Schema
 * Manages store staff, their roles, departments, and active status.
 */
const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Employee name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Employee email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    role: {
      type: String,
      required: [true, 'Employee role is required'],
      enum: ['admin', 'manager', 'sales', 'warehouse', 'support'],
      default: 'sales',
    },
    department: {
      type: String,
      trim: true,
      default: 'General',
    },
    salary: {
      type: Number,
      min: [0, 'Salary cannot be negative'],
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);
