
import { GoogleGenAI, Type } from "@google/genai";
import { LyricRequest, LyricResponse } from "../types";

export const generateLyrics = async (params: LyricRequest, uiLanguage: 'ko' | 'en'): Promise<LyricResponse> => {
  const ai = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  
  const languageInstruction = (() => {
    switch (params.language) {
      case 'English + Korean':
        return 'Blend English and Korean naturally like a top-tier K-Pop track.';
      case 'English + Korean + Japanese':
        return 'Blend English, Korean, and Japanese for a global idol group vibe.';
      case 'Japanese + English':
        return 'Blend Japanese and English, typical for modern J-Pop hits.';
      case 'Korean + Japanese':
        return 'Blend Korean and Japanese naturally.';
      default:
        return `Use ${params.language} as the primary language for the lyrics.`;
    }
  })();
// Force update for Vercel deployment

  const outputLanguage = uiLanguage === 'ko' ? 'Korean' : 'English';

  const systemInstruction = `You are a world-class K-Pop producer and legendary songwriter.
  Your goal is to write high-impact lyrics AND detailed musical directions.
  
  CRITICAL STRUCTURE: You MUST strictly follow this song structure in the 'parts' array:
  1. Intro
  2. Verse 1
  3. Pre-Chorus
  4. Chorus
  5. Verse 2 (Distinct lyrics continuing the story from Verse 1)
  6. Bridge
  7. Outro
  
  CRITICAL: You MUST provide the following fields strictly in ${outputLanguage}:
  - title
  - explanation
  - musicalAdvice.melodyDescription
  - musicalAdvice.instrumentalStyle
  
  The 'parts.type' should remain in English (e.g., Intro, Verse 1, Verse 2, Pre-Chorus, Chorus, Bridge, Outro).
  
  Structure your output strictly as a JSON object with:
  - title (string): An evocative title in ${outputLanguage}.
  - parts (array): Each object MUST contain:
    - type: 'Intro'|'Verse 1'|'Pre-Chorus'|'Chorus'|'Verse 2'|'Bridge'|'Outro'
    - content: The lyrics. Follow the Language Policy for this field.
    - chords: A professional chord progression (e.g., "Am7 - Dm7 - G13 - Cmaj7").
  - musicalAdvice (object):
    - melodyDescription: Detailed singing/performance guide in ${outputLanguage}.
    - instrumentalStyle: Detailed synth, beat, and instrument guide in ${outputLanguage}.
    - referenceTracks: 3 specific real-world artists/songs.
  - explanation (string): A brief breakdown of the themes in ${outputLanguage}.

  Language Policy (for Content): ${languageInstruction}
  Genre: ${params.genre}.
  Mood: ${params.mood}.
  Artist Style Inspiration: ${params.artistStyle || 'Modern high-end production'}.`;

  const prompt = `Topic: "${params.topic}". Generate a hit song with the structure: Intro, Verse 1, Pre-Chorus, Chorus, Verse 2, Bridge, Outro. Ensure Verse 2 provides fresh content and development for the song's story.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            parts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  content: { type: Type.STRING },
                  chords: { type: Type.STRING }
                },
                required: ["type", "content", "chords"]
              }
            },
            musicalAdvice: {
              type: Type.OBJECT,
              properties: {
                melodyDescription: { type: Type.STRING },
                instrumentalStyle: { type: Type.STRING },
                referenceTracks: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["melodyDescription", "instrumentalStyle", "referenceTracks"]
            },
            explanation: { type: Type.STRING }
          },
          required: ["title", "parts", "musicalAdvice"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error(uiLanguage === 'ko' ? "데이터베이스 연결에 실패했습니다. 다시 시도해주세요." : "Failed to connect to the studio server. Try again.");
  }
};
