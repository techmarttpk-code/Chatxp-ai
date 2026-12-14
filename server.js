import "dotenv/config";
import express from "express";
import { GoogleGenAI } from "@google/genai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Keep only valid, recent text messages. The browser never receives the API key.
app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: "Server par Gemini API key set nahi hai. .env file check karo."
      });
    }

    const incoming = req.body?.messages;
    if (!Array.isArray(incoming) || incoming.length === 0) {
      return res.status(400).json({ error: "Message history missing hai." });
    }

    const messages = incoming
      .filter(m =>
        m &&
        (m.role === "user" || m.role === "model") &&
        typeof m.text === "string" &&
        m.text.trim()
      )
      .slice(-20)
      .map(m => ({
        role: m.role,
        parts: [{ text: m.text.slice(0, 12000) }]
      }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Aakhri message user ka hona chahiye." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: messages,
      config: {
        systemInstruction:
          "Tumhara naam CHATXP hai. User se dostana, seedhi aur asaan Roman Urdu mein baat karo. Agar user English mein jawab maange to English use karo. Jawab helpful, accurate aur safe rakho. Agar kisi baat ka yaqeen na ho to saaf batao. Apne aap ko ChatGPT ya Google ka official product mat kaho."
      }
    });

    const answer = response.text?.trim();
    if (!answer) {
      return res.status(502).json({ error: "AI se khaali jawab mila. Dobara try karo." });
    }

    res.json({ answer });
  } catch (error) {
    console.error("Gemini request failed:", error);
    res.status(500).json({
      error: "AI se jawab nahi aa saka. API key, model access aur internet connection check karo."
    });
  }
});

app.listen(PORT, () => {
  console.log(`CHATXP AI V2: http://localhost:${PORT}`);
});
