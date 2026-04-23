import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wwtpfwxlpusgjbhpjrex.supabase.co'
const supabaseKey = 'sb_publishable_t81Z-QHnmTY2XmODRC95aA_AHiNZy2c'

export const supabase = createClient(supabaseUrl, supabaseKey)