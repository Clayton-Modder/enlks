export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'staff' | 'client';
  balance: number;
  plan: string;
  status: string;
  payment_info?: string;
  created_at: string;
}

export interface Link {
  id: number;
  user_id: number;
  original_url: string;
  hash: string;
  status: string;
  cliques: number;
  receita_total: number;
  created_at: string;
}

export interface Click {
  id: number;
  link_id: number;
  ip: string;
  user_agent: string;
  country: string;
  is_valid: number;
  revenue: number;
  created_at: string;
}

export interface Withdrawal {
  id: number;
  user_id: number;
  amount: number;
  status: 'pending' | 'approved' | 'paid' | 'rejected';
  created_at: string;
  user_name?: string;
  user_email?: string;
}
