import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SupabaseProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  language: string;
  theme: string;
  is_premium: boolean;
  notifications_enabled: boolean;
  created_at: string;
}

export interface SupabaseTicket {
  id: string;
  user_id: string;
  event_type: string;
  event_date: string;
  location: string;
  price: number;
  payment_method: string;
  status: string;
  created_at: string;
}
