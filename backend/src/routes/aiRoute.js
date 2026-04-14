import { Router } from "express";
import fetch from "node-fetch";
import { config } from "../config.js";

const router = Router();

// 🔥 Gemini call
async function callGemini(prompt) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${config.geminiApiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      }),
    }
  );

  const data = await response.json();
  return data;
}

// 🔥 Safe text extraction
function extractText(data) {
  if (data?.error) {
    if (data.error.code === 429) {
      return "⚠️ AI limit reached. Please try again later.";
    }
    return "⚠️ AI error occurred";
  }

  try {
    return data.candidates[0].content.parts
      .map((p) => p.text)
      .join("");
  } catch {
    return "⚠️ No response from AI";
  }
}

// ✅ GENERATE PROFILE
router.post("/generate-profile", async (req, res) => {
  try {
    const { input, role } = req.body;

    const prompt = `
Generate a professional resume summary.

Role: ${role}
Details: ${input}
`;

    const data = await callGemini(prompt);
    res.json({ text: extractText(data) });
  } catch {
    res.json({ text: "⚠️ Error generating profile" });
  }
});

// ✅ SUGGEST JOBS
router.post("/suggest-jobs", async (req, res) => {
  try {
    const { input } = req.body;

    const prompt = `
Suggest 5 job roles based on:
${input}

Give short bullet points.
`;

    const data = await callGemini(prompt);
    res.json({ text: extractText(data) });
  } catch {
    res.json({ text: "⚠️ Error suggesting jobs" });
  }
});

// ✅ GENERATE POST
router.post("/generate-post", async (req, res) => {
  try {
    const { input } = req.body;

    const prompt = `
Write a professional LinkedIn post about:
${input}
`;

    const data = await callGemini(prompt);
    res.json({ text: extractText(data) });
  } catch {
    res.json({ text: "⚠️ Error generating post" });
  }
});

export default router;