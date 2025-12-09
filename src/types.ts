export interface Category {
  id: string;
  user_id: string;
  name: string;
  monthly_budget: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  category_id: string | null;
  date: string; // YYYY-MM-DD
  week_index: number;
  description: string | null;
  amount: number;
  created_at: string;
}
