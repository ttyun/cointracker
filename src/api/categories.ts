import { supabase } from "../supabaseClient";
import type { Category } from "../types";

export async function fetchCategories(userId: string): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("user_id", userId);

  if (error) throw error;
  return data as Category[];
}

export async function createCategory(
  userId: string,
  name: string,
  monthlyBudget: number
): Promise<Category> {
  const { data, error } = await supabase
    .from("categories")
    .insert([{ user_id: userId, name, monthly_budget: monthlyBudget }])
    .select()
    .single();

  if (error) throw error;
  return data as Category;
}
