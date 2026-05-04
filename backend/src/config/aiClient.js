import dotenv from 'dotenv';

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-pro';

if (!GEMINI_API_KEY) {
  console.warn(
    'GEMINI_API_KEY is not set. AI-based questions and evaluations will not work until you configure it in backend/.env.'
  );
}

// Build the API URL from the configured model.
// NOTE: Your key clearly expects the v1beta endpoint (per error message),
// so we call v1beta here. Make sure GEMINI_MODEL matches exactly the model
// name shown in Google AI Studio (e.g. gemini-pro, gemini-1.5-pro, gemini-1.5-flash).
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

/**
 * Low-level helper to call Google Gemini API.
 * Expects the model to return plain JSON in the first candidate part.
 */
async function callGemini(prompt) {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured on the server');
  }

  const res = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gemini API error: ${res.status} ${res.statusText} - ${text}`);
  }

  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') ||
    '';

  if (!text) {
    throw new Error('Empty response from Gemini API');
  }

  // Model is instructed to return JSON, but it may wrap it in code fences.
  const cleaned = text
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Failed to parse Gemini JSON response: ${err.message}`);
  }
}

/**
 * Generate interview questions for a role.
 * Returns an array of { id, role, question, modelAnswer }.
 */
export async function generateQuestions(role, count = 5) {
  const safeCount = Math.min(Math.max(parseInt(count, 10) || 5, 1), 15);

  const prompt = `
You are an expert technical interviewer.
Generate ${safeCount} high-quality interview questions for the role: "${role}".

Return ONLY valid JSON in the following exact format (no extra text, no explanations):
[
  {
    "question": "string",
    "modelAnswer": "string"
  }
]

Requirements:
- Questions should be realistic, practical, and modern.
- Model answers should be concise but accurate, like a very strong candidate's answer.
`;

  const result = await callGemini(prompt);

  if (!Array.isArray(result)) {
    throw new Error('Gemini questions response is not an array');
  }

  return result.map((q, index) => ({
    id: index + 1,
    role,
    question: q.question,
    modelAnswer: q.modelAnswer,
  }));
}

/**
 * Evaluate a candidate's answer.
 * Returns { score, feedback, correctAnswer }.
 * Score is from 0 to 10.
 */
export async function evaluateAnswer({ role, question, userAnswer, modelAnswer }) {
  const prompt = `
You are evaluating a candidate's interview answer.

Role: ${role}
Question: ${question}
Reference (ideal) answer: ${modelAnswer || 'N/A'}
Candidate answer: ${userAnswer}

Evaluate the candidate's answer and respond ONLY with valid JSON in this exact format:
{
  "score": number,          // integer from 0 to 10
  "feedback": "string",     // 2-4 concise sentences of constructive feedback
  "correctAnswer": "string" // a clear, strong model answer
}

Scoring rules:
- 9-10: Excellent, covers all key points clearly and accurately.
- 7-8: Good, minor gaps or slight inaccuracies.
- 5-6: Partial, some understanding but missing important points.
- 3-4: Weak, major gaps or confusion.
- 0-2: Very poor or irrelevant answer.
`;

  const result = await callGemini(prompt);

  const score = Math.min(
    10,
    Math.max(0, Number.isFinite(result.score) ? Math.round(result.score) : 0),
  );

  return {
    score,
    feedback: result.feedback || 'No feedback provided.',
    correctAnswer: result.correctAnswer || modelAnswer || 'No reference answer provided.',
  };
}

