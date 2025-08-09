import type { NextApiRequest, NextApiResponse } from 'next';
import { getDesignsFromSupabase } from '../../services/supabaseClient';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { userId } = req.query;
    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid userId' });
    }
    const designs = await getDesignsFromSupabase(userId);
    return res.status(200).json({ designs });
  } catch (error) {
    return res.status(500).json({ error: 'Fetch failed', details: (error as Error).message });
  }
}
