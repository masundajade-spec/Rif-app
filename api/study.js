import { createClient } from '@supabase/supabase-js';
import { study } from '../server/study.js';

export default function handler(req, res) {
  return study(req, res, {
    apiKey: process.env.ANTHROPIC_API_KEY,
    getDatabase: () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    }),
  });
}
