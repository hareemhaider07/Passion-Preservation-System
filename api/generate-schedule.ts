import type { VercelRequest, VercelResponse } from '@vercel/node';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY,
});

interface Passion {
  name: string;
  category: string;
}

interface ScheduleBlock {
  time: string;
  passion: string;
  activity: string;
  duration: string;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { passions } = req.body as { passions: Passion[] };

    if (!passions || passions.length === 0) {
      return res.status(400).json({ error: 'No passions provided' });
    }

    // Create prompt for OpenAI
    const passionsList = passions
      .map((p) => `- ${p.name} (${p.category})`)
      .join('\n');

    const prompt = `You are an AI assistant helping people preserve their identity by creating micro-schedules for their passions.

Given these passions:
${passionsList}

Create a daily micro-schedule with 4-6 "Passion Spark" blocks throughout the day. Each block should be 15-30 minutes long and designed to maintain engagement with different passions.

Return ONLY a JSON array with this exact format (no markdown, no code blocks):
[
  {
    "time": "7:00 AM",
    "passion": "Passion Name",
    "activity": "Specific actionable activity",
    "duration": "20 min"
  }
]

Make activities specific, actionable, and varied. Spread them throughout a typical day (morning, afternoon, evening).`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful AI that creates personalized schedules to help people maintain their passions and prevent identity drift. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 1000,
    });

    const responseText = completion.choices[0]?.message?.content?.trim();

    if (!responseText) {
      throw new Error('No response from OpenAI');
    }

    // Parse the JSON response
    let schedule: ScheduleBlock[];
    try {
      schedule = JSON.parse(responseText);
    } catch (parseError) {
      // If parsing fails, try to extract JSON from markdown code blocks
      const jsonMatch = responseText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
      if (jsonMatch) {
        schedule = JSON.parse(jsonMatch[1]);
      } else {
        schedule = JSON.parse(responseText);
      }
    }

    return res.status(200).json({ schedule });
  } catch (error) {
    console.error('Error generating schedule:', error);
    return res.status(500).json({
      error: 'Failed to generate schedule',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
