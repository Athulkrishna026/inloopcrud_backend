const express = require("express");

const router = express.Router();

const {
  addEmployee,
  getEmployeeById,
  getActiveEmployees,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

router.post("/", addEmployee);

router.get("/", getActiveEmployees);

router.get("/:id", getEmployeeById);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);

module.exports = router;