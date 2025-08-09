import type { NextApiRequest, NextApiResponse } from 'next';
import { uploadToCloudinary } from '../../services/cloudinary';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    // Parse multipart/form-data or base64
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', async () => {
      const buffer = Buffer.concat(chunks);
      let imageUrl = '';
      // Try to parse as base64
      const isBase64 = buffer.toString().startsWith('data:image');
      if (isBase64) {
        imageUrl = await uploadToCloudinary(buffer.toString());
      } else {
        // Fallback: treat as raw image buffer
        imageUrl = await uploadToCloudinary(buffer);
      }
      return res.status(200).json({ imageUrl });
    });
  } catch (error) {
    return res.status(500).json({ error: 'Image upload failed', details: (error as Error).message });
  }
}
