import axios from 'axios';

const SYSTEM_PROMPT = `You are a cybersecurity expert specializing in phishing detection.
Analyze the email or URL provided by the user.
Respond ONLY in this exact JSON format. No extra text. No markdown. Pure JSON only.

{
  "threat_score": <integer 0-100>,
  "verdict": "<Safe | Suspicious | Dangerous>",
  "indicators": ["<specific red flag 1>", "<specific red flag 2>", "<specific red flag 3>"],
  "attack_technique": "<specific phishing technique name>",
  "attackers_goal": "<what the attacker was trying to achieve, in plain English>",
  "user_action": "<specific steps the user should take right now>"
}

Scoring: 0-40 Safe, 41-70 Suspicious, 71-100 Dangerous.
Be specific in indicators — name exact domains, phrases, or mismatches found.
For attackers_goal explain the real-world consequence (money, credentials, data).
For user_action give concrete steps: delete, report, change password, etc.`;

function parseResponse(rawText) {
  try {
    return JSON.parse(rawText);
  } catch {
    const match = rawText.match(/\{[\s\S]*\}/);
    if (match) {
      try { return JSON.parse(match[0]); } catch { return null; }
    }
    return null;
  }
}

export async function analyzePhishing(input) {
  const key = process.env.REACT_APP_OPENROUTER_KEY;
  if (!key) throw new Error('OpenRouter API key not found. Restart the dev server.');

  let res;
  try {
    res = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.5-flash',
        max_tokens: 600,
        temperature: 0,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: input },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
          'X-Title': 'PhishShield AI',
        },
      }
    );
  } catch (err) {
    const status = err.response?.status;
    const msg = err.response?.data?.error?.message || err.message;
    if (status === 401) throw new Error('Invalid OpenRouter API key.');
    if (status === 429) throw new Error(`Rate limit: ${msg || 'Free tier limit hit. Try a different model or add credits.'}`);
    if (status === 404) throw new Error(`Model not found (404). Check OpenRouter model name. Details: ${msg}`);
    throw new Error(`OpenRouter error ${status}: ${msg}`);
  }

  const raw = res.data.choices[0].message.content;
  const parsed = parseResponse(raw);
  if (!parsed) throw new Error('AI returned unexpected format. Try again.');

  // Normalize field names — AI models vary
  return {
    threat_score: parsed.threat_score ?? parsed.threatScore ?? parsed.score ?? 50,
    verdict: parsed.verdict ?? 'Suspicious',
    indicators: parsed.indicators ?? parsed.red_flags ?? parsed.redFlags ?? [],
    attack_technique: parsed.attack_technique ?? parsed.attackTechnique ?? parsed.technique ?? '',
    attackers_goal: parsed.attackers_goal ?? parsed.attacker_goal ?? parsed.attackerGoal ?? parsed.goal ?? '',
    user_action: parsed.user_action ?? parsed.userAction ?? parsed.action ?? parsed.recommended_action ?? '',
  };
}
