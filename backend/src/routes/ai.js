import { Router } from "express";
import fetch from "node-fetch";
import { ok, badRequest } from "../lib/http.js";
import { config } from "../config.js";
import { authMiddleware } from "../lib/auth.js";

const router = Router();

// 🔹 GEMINI CALL
async function callGemini(systemInstruction, contents, maxTokens = 1024) {
  if (!config.geminiApiKey) throw new Error("GEMINI_API_KEY is not configured");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.geminiApiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: maxTokens,
        },
      }),
    }
  );

  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
}

// 🔹 CHAT
router.post("/chat", authMiddleware, async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    const contents = [
      ...history.map((h) => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const reply = await callGemini(
      "You are a helpful career assistant.",
      contents
    );

    return ok(res, {
      reply,
      updatedHistory: [
        ...history,
        { role: "user", text: message },
        { role: "model", text: reply },
      ],
    });

  } catch (err) {
    console.error(err);
    return badRequest(res, "AI error");
  }
});

// 🔹 PROFILE GENERATOR
router.post("/generate-profile", authMiddleware, async (req, res) => {
  try {
    const { skills, role } = req.body;

    const text = await callGemini(
      "Write a professional bio.",
      [{
        role: "user",
        parts: [{ text: `Bio for ${role} with skills: ${skills}` }],
      }]
    );

    return ok(res, { text });

  } catch (err) {
    return badRequest(res, "Error generating profile");
  }
});

// 🔹 TEST
router.get("/test", (_req, res) => {
  res.json({ message: "AI working ✅" });
});

export default router;