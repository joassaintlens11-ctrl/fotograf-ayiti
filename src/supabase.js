import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://qtsrofrtrwimanjqnawu.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_T6hkg8Lz8Le3xTXZgiyrIw_Hr9YVank';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);