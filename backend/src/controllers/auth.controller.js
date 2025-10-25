// src/controllers/auth.controller.js
const User = require('../models/User.model');
const jwt = require('jsonwebtoken');

// Helper function to generate JWT (already exists)
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @route POST /api/auth/login (already exists)
// @desc Authenticate user & get token
const loginUser = async (req, res) => {
  // ... (previous login logic) ...
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(401).json({ message: 'Invalid username or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


// --- New Admin Functions ---

// @route POST /api/auth/employees
// @desc Admin adds a new employee
// @access Private (Admin only)
const registerEmployee = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Please enter a username and password.' });
  }

  try {
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists.' });
    }

    // Employee is created with role: 'employee' and createdBy: Admin ID
    const employee = await User.create({
      username,
      password,
      role: 'employee',
      createdBy: req.user._id, // The Admin creating the employee
    });

    if (employee) {
      res.status(201).json({
        _id: employee._id,
        username: employee.username,
        role: employee.role,
        message: 'Employee created successfully.',
      });
    } else {
      res.status(400).json({ message: 'Invalid employee data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during employee registration.' });
  }
};

// @route DELETE /api/auth/employees/:id
// @desc Admin deletes an employee
// @access Private (Admin only)
const deleteEmployee = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Prevent Admin from deleting themselves or other Admins (optional safety check)
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete an Admin user.' });
    }
    
    // NOTE: In a real system, you would first check if the employee owns any data 
    // and transfer or archive it. For now, we proceed with simple deletion.

    await User.deleteOne({ _id: req.params.id });

    res.json({ message: 'Employee removed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during employee deletion.' });
  }
};

module.exports = { 
    loginUser, 
    registerEmployee, 
    deleteEmployee 
};