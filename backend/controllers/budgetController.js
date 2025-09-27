import { Budget } from "../models/budgetModel.js";
import { Expense } from "../models/expenseModel.js";


export const getAllBudgets = async (req, res) => {
    try {
        const budgets = await Budget.find();
        res.json(budgets);
    } catch (err) {
        res.status(400).json({ error: 'Error fetching budgets: ' + err.message });
    }
};


// Set or update budget
export const setBudget = async (req, res) => {
    try {
        const { category, amount, startDate, endDate } = req.body;

        const budget = await Budget.findOneAndUpdate(
            { category },
            {
                category,
                amount: Number(amount),
                startDate: startDate ? Date.parse(startDate) : new Date(),
                endDate: endDate ? Date.parse(endDate) : new Date(new Date().setMonth(new Date().getMonth() + 1))
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        res.json(budget);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};

// Get budget by category
export const getBudget = async (req, res) => {
    try {
        const budget = await Budget.findOne({ category: req.params.category });
        res.json(budget);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};

// Predict spending
export const predictSpending = async (req, res) => {
    try {
        const category = req.params.category;
        const budget = await Budget.findOne({ category });

        if (!budget) return res.status(404).json('Budget for this category not found.');

        const today = new Date();
        const budgetStartDate = new Date(budget.startDate);
        const budgetEndDate = budget.endDate ? new Date(budget.endDate) : new Date(today.getFullYear(), today.getMonth() + 1, 0);

        if (today > budgetEndDate) return res.json({ message: "Budget period has ended." });

        const expenses = await Expense.find({
            category,
            date: { $gte: budgetStartDate, $lte: today }
        });

        const totalSpent = expenses.reduce((acc, expense) => acc + expense.amount, 0);
        const daysElapsed = (today.getTime() - budgetStartDate.getTime()) / (1000 * 3600 * 24);

        if (daysElapsed < 1) {
            return res.json({
                prediction: "Not enough data to predict.",
                totalSpent,
                budgetAmount: budget.amount
            });
        }

        const averageDailySpending = totalSpent / daysElapsed;
        const totalDaysInBudget = (budgetEndDate.getTime() - budgetStartDate.getTime()) / (1000 * 3600 * 24);
        const projectedSpending = averageDailySpending * totalDaysInBudget;

        if (projectedSpending > budget.amount) {
            let daysToOverspend = 0;
            let cumulativeSpending = totalSpent;
            for (let i = Math.ceil(daysElapsed); i <= totalDaysInBudget; i++) {
                cumulativeSpending += averageDailySpending;
                if (cumulativeSpending > budget.amount) {
                    daysToOverspend = i;
                    break;
                }
            }

            if (daysToOverspend > 0) {
                const overspendDay = new Date(budgetStartDate);
                overspendDay.setDate(overspendDay.getDate() + daysToOverspend);
                return res.json({
                    prediction: `At this rate, you will overspend your budget around ${overspendDay.toLocaleDateString()}.`,
                    totalSpent,
                    budgetAmount: budget.amount,
                    projectedSpending: projectedSpending.toFixed(2)
                });
            }
        }

        res.json({
            prediction: "You are on track to stay within your budget.",
            totalSpent,
            budgetAmount: budget.amount,
            projectedSpending: projectedSpending.toFixed(2)
        });

    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};
