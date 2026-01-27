import OpenAI from 'openai';

// This will work in development when VITE_OPENAI_API_KEY is set
// In production, it will use the serverless function instead
export async function generateScheduleLocal(passions: Array<{ name: string; category: string }>) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenAI API key not configured. Add VITE_OPENAI_API_KEY to your .env file');
  }

  const openai = new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true, // Only for development!
  });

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

  try {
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
    let schedule;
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

    return schedule;
  } catch (error) {
    console.error('OpenAI Error:', error);
    throw error;
  }
}
