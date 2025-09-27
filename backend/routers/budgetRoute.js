import express from "express";
import {getAllBudgets, getBudget, predictSpending, setBudget} from "../controllers/budgetController.js";
const router = express.Router();

// Set or update budget
router.post('/set', setBudget);
router.get('/', getAllBudgets);

// Get budget by category
router.get('/:category', getBudget);

// Predict spending
router.get('/predict/:category', predictSpending);

export default router;