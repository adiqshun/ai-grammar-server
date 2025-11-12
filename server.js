// server.js — AI Grammar Correction Server (configured for your Blogger site)
import express from "express";
import bodyParser from "body-parser";
import helmet from "helmet";
import cors from "cors";
import fetch from "node-fetch"; // or use global fetch in Node 18+

const app = express();
app.use(helmet());
app.use(bodyParser.json({ limit: "60kb" }));
// CORS locked to your blog domain
app.use(cors({ origin: ["https://moneyelevate.blogspot.com"] }));

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) console.warn("⚠️ OPENAI_API_KEY not found in environment");

app.post("/api/ai-check", async (req, res) => {
  try {
    const { text, language = "en" } = req.body;
    if (!text || typeof text !== "string")
      return res.status(400).json({ error: "text required" });

    const prompt = `You are an expert English editor. Correct grammar, punctuation, and spelling without changing meaning. 
Return JSON with fields: 
{
  "corrected": "<corrected text>",
  "explanations": [ {"original":"...","issue":"...","suggestion":"..."} ]
}
Text: '''${text}'''`;

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant that returns valid JSON only." },
          { role: "user", content: prompt },
        ],
        max_tokens: 700,
        temperature: 0,
      }),
    });

    if (!resp.ok) {
      const textErr = await resp.text();
      return res.status(500).json({ error: `OpenAI error: ${textErr}` });
    }

    const data = await resp.json();
    const output = data.choices?.[0]?.message?.content || "";
    let parsed;
    try {
      parsed = JSON.parse(output);
    } catch (e) {
      return res.json({ corrected: output, explanations: [], note: "Raw output (JSON parse failed)" });
    }

    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
