import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Vérification clé API au démarrage
if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY manquante dans .env");
  process.exit(1);
} else {
  console.log("✅ GEMINI_API_KEY chargée");
}

// Route principale du chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { contents } = req.body;

    if (!contents) {
      return res.status(400).json({ error: "Missing contents" });
    }

    // ⭐ CORRECTION APPLIQUÉE ICI : 'gemini-pro' remplacé par 'gemini-2.5-flash'
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 800
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("❌ Gemini API error:", data);
      // Retourne l'erreur reçue de l'API Gemini
      return res.status(500).json(data);
    }

    res.json(data);

  } catch (error) {
    console.error("❌ Server error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Démarrage serveur
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});