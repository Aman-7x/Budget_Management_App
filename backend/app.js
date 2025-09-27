import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnect } from "./configs/dbConnection.js";
import expensesRouter from "./routers/expenseRoute.js";
import budgetRouter from "./routers/budgetRoute.js"

dotenv.config();
dbConnect();
const app = express();
const port = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


app.use('/expenses', expensesRouter);
app.use('/budget', budgetRouter);

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});
