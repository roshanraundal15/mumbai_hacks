// backend/index.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const Groq = require('groq-sdk'); // npm install groq-sdk

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5173;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
if (!GROQ_API_KEY) console.warn('GROQ_API_KEY missing in .env');

const groq = new Groq({ apiKey: GROQ_API_KEY });

// Recommended modern models (from Groq deprecation doc)
const RECOMMENDED_MODELS = [
  process.env.GROQ_MODEL,                // explicit override
  // replacements from deprecation notice:
  'llama-3.1-8b-instant',
  'llama-3.3-70b-versatile',
  'mixtral-8x7b',
  'mistral-saba-24b',
  'qwen/qwen3-32b',
  'openai/gpt-oss-120b'
].filter(Boolean);

async function tryModel(model, messages, temperature, max_tokens) {
  try {
    const resp = await groq.chat.completions.create({
      model,
      messages,
      temperature: Number(temperature || 0.2),
      max_tokens: Number(max_tokens || 600)
    });
    return resp;
  } catch (err) {
    throw err;
  }
}

app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, language = 'en', temperature = 0.2 } = req.body;
    if (!prompt || !String(prompt).trim()) return res.status(400).json({ error: 'Missing prompt' });

    const finalPrompt = `You are FinTrack, a professional financial assistant.
Reply in ${language}.
User: ${prompt}
Requirements:
- Short summary first
- Clear, step-by-step actionable steps
- Simple, professional language`;

    const messages = [
      { role: 'system', content: 'You are FinTrack AI Assistant.' },
      { role: 'user', content: finalPrompt }
    ];

    let lastErr = null;
    let usedModel = null;
    let success = null;

    for (const model of RECOMMENDED_MODELS) {
      if (!model) continue;
      try {
        console.log('Trying model:', model);
        const resp = await tryModel(model, messages, temperature, process.env.MAX_TOKENS || 600);
        // minimal validation
        if (resp && (resp.choices?.length || resp.output || resp.candidates)) {
          success = resp;
          usedModel = model;
          break;
        }
      } catch (err) {
        lastErr = err;
        const msg = String(err?.message || err);
        console.warn(`Model ${model} failed:`, msg);
        // if auth error, break and report
        if (/401|unauthenticated/i.test(msg)) {
          return res.status(401).json({ error: 'Authentication error with Groq. Check your API key.' });
        }
        // continue for model_not_found or decommissioned
        continue;
      }
    }

    if (!success) {
      return res.status(502).json({
        error: 'Groq provider error - no accessible models',
        details: lastErr ? (lastErr.message || String(lastErr)) : 'No models returned'
      });
    }

    // extract text (robust)
    let reply = '';
    if (success.choices && success.choices[0]) {
      reply = success.choices[0].message?.content || success.choices[0].text || '';
    } else if (success.output && success.output[0]) {
      reply = success.output[0].content?.map(p => p.text || p).join('') || JSON.stringify(success.output[0]);
    } else if (success.candidates && success.candidates[0]) {
      const c = success.candidates[0];
      if (c.content) reply = c.content.flatMap(x => x.parts || x).map(p => p.text || p).join('');
      else reply = JSON.stringify(c);
    } else {
      reply = JSON.stringify(success);
    }

    return res.json({ reply, model: usedModel });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'server error', details: String(err?.message || err) });
  }
});

app.listen(PORT, () => console.log(`FinTrack (Groq) backend listening on ${PORT}`));
