import type { NextApiRequest, NextApiResponse } from 'next';
import { saveDesignToSupabase } from '../../services/supabaseClient';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { userId, imageUrl, analysisData } = req.body;
    if (!userId || !imageUrl || !analysisData) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    await saveDesignToSupabase(userId, imageUrl, analysisData);
    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: 'Save failed', details: (error as Error).message });
  }
}
