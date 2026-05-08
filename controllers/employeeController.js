const Employee = require("../models/Employee");


// Add Employee
const addEmployee = async (req, res) => {
  try {
    const { name, email, department, salary } = req.body;

    const existingEmployee = await Employee.findOne({ email });

    if (existingEmployee) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const employee = await Employee.create({
      name,
      email,
      department,
      salary: parseFloat(salary),
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Employee By ID
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.json(employee);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Active Employees
const getActiveEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({
      status: "ACTIVE",
    });

    res.json(employees);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Update Employee
const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    employee.name = req.body.name || employee.name;
    employee.email = req.body.email || employee.email;
    employee.department =
      req.body.department || employee.department;
    employee.salary =
      req.body.salary || employee.salary;

    const updatedEmployee = await employee.save();

    res.json(updatedEmployee);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Soft Delete Employee
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    employee.status = "INACTIVE";

    await employee.save();

    res.json({
      message: "Employee marked as INACTIVE",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addEmployee,
  getEmployeeById,
  getActiveEmployees,
  updateEmployee,
  deleteEmployee,
};