import { Injectable } from '@angular/core';
import { GoogleGenAI } from "@google/genai";

@Injectable({ providedIn: 'root' })
export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // The API key MUST be provided via environment variables for security.
    // This is especially important for deployments on platforms like Vercel.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY environment variable not set.");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async fetchLyrics(title: string, artist: string): Promise<string> {
    const prompt = `Provide the lyrics for the song "${title}" by ${artist}. Only return the lyrics text, without any additional titles, headers, or explanations.`;
    
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      console.error('Error fetching lyrics from Gemini API:', error);
      throw new Error('Could not fetch lyrics. Please try again later.');
    }
  }
}
