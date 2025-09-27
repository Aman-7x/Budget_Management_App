import { Expense } from "../models/expenseModel.js";

// Get all expenses
export const getAllExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find();
        res.json(expenses);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};

// Add new expense
export const addExpense = async (req, res) => {
    try {
        const { description, amount, category, date } = req.body;

        const newExpense = new Expense({
            description,
            amount: Number(amount),
            category,
            date: Date.parse(date)
        });

        await newExpense.save();
        res.json('Expense added!');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};


export const getExpensesByCategory = async (req, res) => {
    try {
        const expenses = await Expense.find({ category: req.params.category }).sort({ date: -1 });

        if (!expenses || expenses.length === 0) {
            return res.status(404).json('No expenses found for this category.');
        }

        res.json(expenses);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};