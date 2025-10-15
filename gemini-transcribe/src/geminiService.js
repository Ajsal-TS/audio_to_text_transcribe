import { GoogleGenAI, Modality } from "@google/genai";

/**
 * Transcribe audio using Google Gemini Live API
 * @param {string} base64Audio - base64 string of audio file
 * @param {string} apiKey - Gemini API key
 * @returns {Promise<string>} - Transcribed text
 */
export const transcribeAudio = (base64Audio, apiKey) => {
  return new Promise((resolve, reject) => {
    let fullTranscription = "";
    const ai = new GoogleGenAI({ apiKey });

    const sessionPromise = ai.live.connect({
      model: "gemini-2.5-flash-native-audio-preview-09-2025",
      callbacks: {
        onopen: () => console.log("🔗 Gemini session opened"),
        onmessage: (message) => {
          if (message.serverContent?.inputTranscription) {
            fullTranscription += message.serverContent.inputTranscription.text;
          }
          if (message.serverContent?.turnComplete) {
            console.log("✅ Transcription complete");
            sessionPromise.then((session) => session.close());
            resolve(fullTranscription);
          }
        },
        onerror: (e) => {
          console.error("Gemini API Error:", e);
          reject(new Error(`Gemini Live API error: ${e.message}`));
        },
        onclose: () => {
          if (!fullTranscription) {
            reject(new Error("Connection closed before transcription finished"));
          }
        },
      },
      config: {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
      },
    });

    sessionPromise
      .then((session) => {
        session.sendRealtimeInput({
          media: {
            data: base64Audio,
            mimeType: "audio/pcm;rate=16000",
          },
        });
      })
      .catch((err) => reject(err));
  });
};
