import { useEffect, useState, useMemo } from "react";
import type { Category, Transaction } from "../types";
import { fetchCategories } from "../api/categories";
import { fetchMonthlyTransactions } from "../api/transactions";
import { startOfMonth, endOfMonth, format } from "date-fns";

interface Props { userId: string; }

interface CategoryTotals {
  category: Category;
  weeklyTotals: number[];
  monthlyTotal: number;
}

export default function Dashboard({ userId }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);

  // Load categories and transactions
  useEffect(() => {
    async function loadData() {
      const cats = await fetchCategories(userId);
      setCategories(cats);

      const trxs = await fetchMonthlyTransactions(
        userId,
        format(monthStart, "yyyy-MM-dd"),
        format(monthEnd, "yyyy-MM-dd")
      );
      setTransactions(trxs);
    }
    loadData();
  }, [userId]);

  // Compute totals using useMemo
  const totals = useMemo<CategoryTotals[]>(() => {
    if (categories.length === 0) return [];

    return categories.map((cat) => {
      const weeklyTotals = Array(5).fill(0);
      const catTrx = transactions.filter((t) => t.category_id === cat.id);
      catTrx.forEach((t) => {
        const weekIdx = t.week_index - 1;
        if (weekIdx >= 0 && weekIdx < 5) weeklyTotals[weekIdx] += t.amount;
      });
      const monthlyTotal = weeklyTotals.reduce((a, b) => a + b, 0);
      return { category: cat, weeklyTotals, monthlyTotal };
    });
  }, [categories, transactions]);

  // Overall totals
  const overallWeeklyTotals = useMemo(() => {
    const arr = Array(5).fill(0);
    totals.forEach((t) => t.weeklyTotals.forEach((w, idx) => (arr[idx] += w)));
    return arr;
  }, [totals]);

  const overallMonthlyTotal = useMemo(() => overallWeeklyTotals.reduce((a, b) => a + b, 0), [overallWeeklyTotals]);

  // Helper: progress bar color
  const getProgressColor = (ratio: number) => {
    if (ratio < 0.7) return "bg-green-500";
    if (ratio < 1) return "bg-yellow-400";
    return "bg-red-500";
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">Dashboard</h1>

      <div className="space-y-4">
        {totals.map((t) => {
          const ratio = t.category.monthly_budget > 0 ? t.monthlyTotal / t.category.monthly_budget : 0;
          return (
            <div key={t.category.id} className="border rounded p-4 shadow-sm">
              <h2 className="font-semibold">{t.category.name}</h2>

              <div className="flex justify-between text-sm mt-2">
                {t.weeklyTotals.map((w, idx) => (
                  <div key={idx} className="text-center">
                    <div className="font-medium">W{idx + 1}</div>
                    <div>${w.toFixed(2)}</div>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mt-3">
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`${getProgressColor(ratio)} h-4 rounded-full`}
                    style={{ width: `${Math.min(ratio * 100, 100)}%` }}
                  />
                </div>
                <div className="text-right text-sm mt-1">
                  ${t.monthlyTotal.toFixed(2)} / ${t.category.monthly_budget.toFixed(2)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t pt-4">
        <h2 className="font-bold text-lg text-center">Overall</h2>
        <div className="flex justify-between text-sm mt-2">
          {overallWeeklyTotals.map((w, idx) => (
            <div key={idx} className="text-center">
              <div className="font-medium">W{idx + 1}</div>
              <div>${w.toFixed(2)}</div>
            </div>
          ))}
        </div>
        <div className="mt-2 text-right font-bold">Total: ${overallMonthlyTotal.toFixed(2)}</div>
      </div>
    </div>
  );
}
