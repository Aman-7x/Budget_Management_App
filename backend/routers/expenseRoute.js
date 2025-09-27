import express from "express";
const router = express.Router();
import {getAllExpenses , addExpense, getExpensesByCategory} from "../controllers/expenseController.js";

router.get('/', getAllExpenses);
router.get('/:category', getExpensesByCategory);
router.post('/add', addExpense);

export default router;
