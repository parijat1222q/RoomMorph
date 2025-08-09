import type { NextApiRequest, NextApiResponse } from 'next';
import { analyzeRoomImage } from '../../services/aiService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { imageUrl } = req.body;
    if (!imageUrl) return res.status(400).json({ error: 'Missing imageUrl' });
    const analysis = await analyzeRoomImage(imageUrl);
    return res.status(200).json(analysis);
  } catch (error) {
    return res.status(500).json({ error: 'AI analysis failed', details: (error as Error).message });
  }
}
