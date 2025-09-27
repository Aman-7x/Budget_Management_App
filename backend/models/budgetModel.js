import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema({
  category: { type: String, required: true, unique: true },
  amount: { type: Number, required: true },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date }
}, {
  timestamps: true,
});

export const Budget = mongoose.model('Budget', budgetSchema);

