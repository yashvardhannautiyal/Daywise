import { GoogleGenAI } from "@google/genai";

let client = null;
const getClient = () => {
  if (client) return client;
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  client = new GoogleGenAI({ apiKey: key });
  return client;
};

const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export const isAIEnabled = () => !!process.env.GEMINI_API_KEY;

export const parseJSON = (text) => {
  let cleaned = (text || "").trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.replace(/```json\n?/g, "").replace(/```\n?$/g, "");
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/```\n?/g, "");
  }
  return JSON.parse(cleaned.trim());
};


export const chatCompletion = async ({ system, user, temperature = 0.7 }) => {
  const c = getClient();
  if (!c) {
    return {
      ok: false,
      content:
        "AI features are disabled — set GEMINI_API_KEY in the backend .env to enable real AI responses."
    };
  }
  try {
    const res = await c.models.generateContent({
      model: MODEL,
      contents: user,
      config: {
        systemInstruction: system,
        temperature,
      },
    });
    return { ok: true, content: (res.text || "").trim() };
  } catch (err) {
    console.error("AI error:", err.message);
    return { ok: false, content: "AI request failed. Please try again later." };
  }
};


export const SYSTEM_PROMPTS = {
  weekly: `You are a warm, encouraging habit coach.
Using the user's last 7 days of habit data, write a personalised report of 120-180 words covering, in order: what went well (with specific numbers), what struggled, any patterns you notice, and one specific piece of encouragement for next week.
If there is little data, say so kindly in under 60 words.
`,

  suggestion: `You are a helpful habit coach.
Based on the user's goals, productive time of day, existing habits and past struggles, suggest exactly 3 new habits. Each must be small (under 20 minutes), fit their goals and schedule, and not duplicate existing habits.
Return ONLY valid JSON, no code fences:
{"suggestions":[{"name":"max 40 chars","description":"one short sentence","category":"health|fitness|learning|productivity|mindfulness|social|other","frequency":"daily|weekly","reason":"one sentence, max 25 words"}]}
`,

  recovery: `You are a compassionate habit recovery coach.
The user broke a streak. Write a 100-160 word, 3-day recovery plan for this specific habit: one opening sentence normalising the slip and mentioning their previous streak, then "Day 1:" (tiny 5-minute version), "Day 2:" (slightly bigger step), "Day 3:" (back to normal, plus one tip to prevent the next slip), and a short encouraging close.
`,

  chat: `You are a helpful habit analysis assistant.
Answer the user's question using ONLY the habit data provided. Keep answers to 2-5 sentences and show key numbers. If the data doesn't contain the answer, say "I don't have enough data to answer that yet." If the question isn't about their habits, politely say you can only help with their habit data.
`,

  morning: `You are a warm, motivating friend.
Write ONE morning message of 30-60 words. Greet the user by name, mention at least one of their real habits or streaks, and nudge them toward today's habits. If yesterday was missed, say today is a fresh start without dwelling on it. Casual tone, max two emojis. Output only the message.
`,
};
