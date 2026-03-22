import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rgqrwnnopvnlfcoydkeu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJncXJ3bm5vcHZubGZjb3lka2V1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxOTk5NjIsImV4cCI6MjA4OTc3NTk2Mn0.5fJeR6V5oGLE8s8jMj5Bj3kv0PI24-fPJDZ9CTTaUA8';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);