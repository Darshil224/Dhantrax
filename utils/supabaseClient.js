import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://tatfvdqqedenjdtsgztu.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_9xA39HxYS4nFfsxqg7PM9g_EXzWUioB';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);