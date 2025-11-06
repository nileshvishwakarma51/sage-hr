const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

// Get all employees
router.get('/', employeeController.getAllemployees);

// Read a single employee by ID
router.get('/:id', employeeController.getemployeeById);

module.exports = router;