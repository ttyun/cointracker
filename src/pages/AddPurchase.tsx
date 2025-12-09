import { useEffect, useState } from "react";
import type { Category } from "../types";
import { fetchCategories } from "../api/categories";
import { addTransaction } from "../api/transactions";
import { weekOfMonth } from "../utils/dateUtils";

interface Props { userId: string; }

export default function AddPurchase({ userId }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    category_id: "",
    date: new Date().toISOString().slice(0, 10),
    description: "",
    amount: "",
  });

  useEffect(() => {
    async function loadCategories() {
      const cats = await fetchCategories(userId);
      setCategories(cats);
      if (cats.length > 0) setForm((f) => ({ ...f, category_id: cats[0].id }));
    }
    loadCategories();
  }, [userId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const dateObj = new Date(form.date);
    await addTransaction({
      user_id: userId,
      category_id: form.category_id,
      date: form.date,
      week_index: weekOfMonth(dateObj),
      description: form.description,
      amount: Number(form.amount),
    });
    setForm((f) => ({ ...f, description: "", amount: "" }));
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold text-center">Add Purchase</h1>

      <label className="block">
        Category
        <select
          className="w-full border rounded p-2 mt-1"
          value={form.category_id}
          onChange={(e) => setForm({ ...form, category_id: e.target.value })}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        Date
        <input
          type="date"
          className="w-full border p-2 rounded mt-1"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
      </label>

      <label className="block">
        Description
        <input
          type="text"
          className="w-full border p-2 rounded mt-1"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </label>

      <label className="block">
        Amount
        <input
          type="number"
          step="0.01"
          className="w-full border p-2 rounded mt-1"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
      </label>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Add Purchase
      </button>
    </form>
  );
}
