require("dotenv").config();
const express = require("express");

const router = express.Router();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    const prompt = `
    Title: ${title}
    Content: ${content}

    Generate:
    - 3 related blog topics
    - 1 intro paragraph
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    res.json({
      suggestions: response.text,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
