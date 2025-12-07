import { GoogleGenAI } from "@google/genai";
import { AppData } from "../types";

// Initialize the API client
// Note: In a real app, ensure process.env.API_KEY is defined.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MODEL_NAME = 'gemini-2.5-flash';

export const generateDailyInsight = async (data: AppData): Promise<string> => {
  if (!process.env.API_KEY) {
    return "AI insights unavailable. Please configure your API_KEY.";
  }

  const prompt = `
    Analyze the following user data for "CoreSens", a high-performance daily operating system.
    
    User Context:
    - Steps: ${data.fitness.steps} / ${data.fitness.stepsGoal}
    - Sleep: ${data.fitness.sleepHours} hours
    - HRV: ${data.fitness.hrv} ms (Lower is higher stress)
    - Tasks Completed: ${data.tasks.filter(t => t.completed).length} / ${data.tasks.length}
    - Habits: ${data.habits.filter(h => h.completedToday).map(h => h.name).join(', ')} (Done)
    - Latest Journal: "${data.logs[0]?.notes || 'No entry'}"
    
    Goal: Provide a 3-4 sentence "Daily Briefing".
    1. Acknowledge one win.
    2. Identify one physiological or behavioral gap (e.g., low sleep, missed task).
    3. Give a specific, actionable, stoic directive for the rest of the day.
    
    Tone: Professional, direct, slightly stoic. No fluff.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    
    return response.text || "Unable to generate insight.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connectivity issue with CoreSens Intelligence.";
  }
};

export const generateAffirmation = async (mood: string, hrv: number): Promise<string> => {
    if (!process.env.API_KEY) {
        return "Discipline equals freedom.";
    }

    const prompt = `
      Generate a single, powerful, short affirmation (max 12 words).
      Context: User mood is '${mood}' and physiological stress (HRV) is ${hrv} (lower is stressed).
      If stressed, focus on calm/resilience. If energetic, focus on execution/competence.
      Do not use quotes. Just the statement.
    `;

    try {
        const response = await ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
        });
        
        return response.text?.trim() || "Stay the course.";
      } catch (error) {
        return "Focus on what you can control.";
      }
}