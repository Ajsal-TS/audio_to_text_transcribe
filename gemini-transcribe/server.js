import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { transcribeAudio } from "./src/geminiService.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: "50mb" })); // handle large audio payloads

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Audio Transcription API is running 🚀" });
});


// POST /transcribes
app.post("/transcribe", async (req, res) => {
  try {
    const { base64Audio, apiKey } = req.body;

    // Require both audio and key
    if (!base64Audio) {
      return res.status(400).json({ error: "Missing base64Audio in request body" });
    }
    if (!apiKey) {
      return res.status(400).json({ error: "Missing Gemini API key in request body" });
    }

    // Call Gemini model to transcribe
    const transcription = await transcribeAudio(base64Audio, apiKey);

    // Return transcription
    res.json({ transcription });
  } catch (err) {
    console.error("Transcription error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
