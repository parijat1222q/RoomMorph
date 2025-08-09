import axios from 'axios';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY!;

export async function analyzeRoomImage(imageUrl: string) {
  const prompt = `Analyze this room image. List detected furniture, dominant colors, and suggest 2-3 interior design styles. Return JSON with keys: furniture, colors, styles.`;
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are an expert interior designer.' },
        { role: 'user', content: prompt },
        { role: 'user', content: imageUrl }
      ],
      max_tokens: 300,
    },
    {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );
  // Try to parse the model's response as JSON
  try {
    const text = response.data.choices[0].message.content;
    return JSON.parse(text);
  } catch (e) {
    throw new Error('Failed to parse AI response');
  }
}
