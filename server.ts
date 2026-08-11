import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "20mb" }));

  // Helper for Gemini AI instance
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "XTube" });
  });

  // Gemini Video AI Summarizer
  app.post("/api/gemini/summarize", async (req, res) => {
    try {
      const { title, description, transcript, duration } = req.body;
      const ai = getGenAI();

      const prompt = `Analyze this YouTube video titled "${title}". 
Video Description: ${description || "None"}
Video Duration: ${duration || "Unknown"}
Transcript/Content Context: ${transcript || "Not available"}

Please provide:
1. A concise 3-bullet executive summary.
2. 3-5 Key Takeaways.
3. Tone & Sentiment analysis.

Keep formatting clean with Markdown formatting.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      res.json({ summary: response.text || "Could not generate summary." });
    } catch (error: any) {
      console.error("Gemini summarize error:", error);
      res.status(500).json({ error: error?.message || "Failed to generate AI summary." });
    }
  });

  // Gemini Video Q&A Assistant
  app.post("/api/gemini/ask", async (req, res) => {
    try {
      const { title, description, question, history } = req.body;
      const ai = getGenAI();

      const context = `You are XTube AI Assistant, answering viewer questions about the video titled "${title}".
Description: ${description}
Answer concisely, helpfully, and accurately.`;

      const chat = ai.chats.create({
        model: "gemini-3.6-flash",
        config: {
          systemInstruction: context,
        },
      });

      // Send previous conversation context if provided
      if (history && Array.isArray(history)) {
        for (const item of history.slice(-4)) {
          if (item.question) {
            await chat.sendMessage({ message: item.question });
          }
        }
      }

      const response = await chat.sendMessage({ message: question });
      res.json({ answer: response.text || "No response received." });
    } catch (error: any) {
      console.error("Gemini Q&A error:", error);
      res.status(500).json({ error: error?.message || "Failed to process question." });
    }
  });

  // Gemini Auto-Generate Video Chapters
  app.post("/api/gemini/chapters", async (req, res) => {
    try {
      const { title, description, duration } = req.body;
      const ai = getGenAI();

      const prompt = `Generate realistic time-stamped video chapters for a YouTube video titled "${title}".
Duration: ${duration || "10:00"}
Description context: ${description}

Return a valid JSON array of objects with keys: "time" (format MM:SS or HH:MM:SS), "title" (short chapter title).
Example format:
[
  {"time": "00:00", "title": "Introduction"},
  {"time": "01:45", "title": "Main Topic Overview"},
  {"time": "05:12", "title": "Deep Dive & Demo"},
  {"time": "08:30", "title": "Final Thoughts & Outro"}
]`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const chapters = JSON.parse(response.text || "[]");
      res.json({ chapters });
    } catch (error: any) {
      console.error("Gemini chapters error:", error);
      res.status(500).json({ error: error?.message || "Failed to generate chapters." });
    }
  });

  // Gemini Video Creator Metadata Generator (AI Studio Upload helper)
  app.post("/api/gemini/generate-details", async (req, res) => {
    try {
      const { topic, category } = req.body;
      const ai = getGenAI();

      const prompt = `Generate viral YouTube metadata for a video about "${topic}" in category "${category || "General"}".
Return JSON with:
- "title": catchy viral title (under 80 chars)
- "description": engaging description with hashtags and chapters
- "tags": array of 8 relevant search tags
- "category": suggested category name`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const details = JSON.parse(response.text || "{}");
      res.json({ details });
    } catch (error: any) {
      console.error("Gemini metadata gen error:", error);
      res.status(500).json({ error: error?.message || "Failed to generate metadata." });
    }
  });

  // Gemini Smart Search Suggestions
  app.post("/api/gemini/search-suggestions", async (req, res) => {
    try {
      const { query } = req.body;
      if (!query || query.trim().length === 0) {
        return res.json({ suggestions: [] });
      }

      const ai = getGenAI();
      const prompt = `Give 5 realistic YouTube search auto-complete query suggestions for search phrase: "${query}". Return a JSON array of strings.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const suggestions = JSON.parse(response.text || "[]");
      res.json({ suggestions });
    } catch (error: any) {
      // Fallback silently to client filtering if AI fails
      res.json({ suggestions: [] });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`XTube Server running on http://localhost:${PORT}`);
  });
}

startServer();
