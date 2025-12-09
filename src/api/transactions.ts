import { supabase } from "../supabaseClient";
import type { Transaction } from "../types";

export async function addTransaction(
  trx: Omit<Transaction, "id" | "created_at">
): Promise<Transaction> {
  const { data, error } = await supabase
    .from("transactions")
    .insert([trx])
    .select()
    .single();

  if (error) throw error;
  return data as Transaction;
}

export async function fetchMonthlyTransactions(
  userId: string,
  startDate: string,
  endDate: string
): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .gte("date", startDate)
    .lte("date", endDate);

  if (error) throw error;
  return data as Transaction[];
}
