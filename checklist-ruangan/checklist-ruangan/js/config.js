
const SUPABASE_URL = 'https://vdgfsvvkherfsnxcewtq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_w52I15VKCgD2RoOwMJZnug_rGbPR0Dc';

export const sb = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);