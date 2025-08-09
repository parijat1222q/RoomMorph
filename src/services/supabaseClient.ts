import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function saveDesignToSupabase(userId: string, imageUrl: string, analysisData: any) {
  const { error } = await supabase.from('designs').insert([
    { user_id: userId, image_url: imageUrl, analysis_data: analysisData }
  ]);
  if (error) throw new Error(error.message);
}

export async function getDesignsFromSupabase(userId: string) {
  const { data, error } = await supabase.from('designs').select('*').eq('user_id', userId);
  if (error) throw new Error(error.message);
  return data;
}
