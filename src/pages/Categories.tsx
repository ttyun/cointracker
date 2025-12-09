import { useEffect, useState } from "react";
import type { Category } from "../types";
import { fetchCategories, createCategory } from "../api/categories";

interface Props { userId: string; }

export default function Categories({ userId }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({ name: "", monthly_budget: "" });

  useEffect(() => {
    async function loadCategories() {
      const cats = await fetchCategories(userId);
      setCategories(cats);
    }
    loadCategories();
  }, [userId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.monthly_budget) return;
    const newCat = await createCategory(userId, form.name, Number(form.monthly_budget));
    setCategories((cats) => [...cats, newCat]);
    setForm({ name: "", monthly_budget: "" });
  }

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      <h1 className="text-xl font-bold text-center">Categories</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          Name
          <input
            type="text"
            className="w-full border p-2 rounded mt-1"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>

        <label className="block">
          Monthly Budget
          <input
            type="number"
            step="0.01"
            className="w-full border p-2 rounded mt-1"
            value={form.monthly_budget}
            onChange={(e) => setForm({ ...form, monthly_budget: e.target.value })}
          />
        </label>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Add Category
        </button>
      </form>

      <div className="space-y-2 mt-4">
        {categories.map((cat) => (
          <div key={cat.id} className="border p-3 rounded flex justify-between items-center shadow-sm">
            <span>{cat.name}</span>
            <span>${cat.monthly_budget.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
