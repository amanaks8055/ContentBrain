import axios from 'axios'

type ScriptInput = { title: string; audience?: string; tone?: string }

export async function generateScript({ title, audience, tone }: ScriptInput): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'
  if (!apiKey) {
    return `Hook: ${title} — Top 3 tips.\n1) Keep it short\n2) Use a visual hook\n3) End with a CTA\n#hashtags #growth #shorts`
  }
  const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
    model,
    messages: [
      { role: 'system', content: 'You are an expert short-form video script writer for TikTok/Reels/Shorts. Output in max 120 words with emojis and 5 hashtags.' },
      { role: 'user', content: `Title: ${title}\nAudience: ${audience || 'general'}\nTone: ${tone || 'energetic'}` }
    ],
    temperature: 0.8,
  }, { headers: { Authorization: `Bearer ${apiKey}` } })
  const text = resp.data.choices?.[0]?.message?.content || ''
  return text.trim()
}