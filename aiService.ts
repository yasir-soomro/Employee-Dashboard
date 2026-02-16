
import { GoogleGenAI } from "@google/genai";
import { Task, EventItem } from "./types";

/**
 * Generates a context-aware daily briefing for the user.
 */
export async function getExecutiveBriefing(tasks: Task[], schedule: EventItem[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const pendingTasks = tasks.filter(t => t.status !== 'done').map(t => t.title).join(", ");
  const upcomingEvents = schedule.map(e => `${e.time}: ${e.title}`).join(", ");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: Senior Engineer Jordan. Pending: [${pendingTasks}]. Schedule: [${upcomingEvents}]. 
      Task: Provide a 25-word executive daily briefing. Professional, punchy, futuristic tone. Focus on high-impact priorities.`,
      config: {
        temperature: 0.75,
        topP: 0.9,
      }
    });
    return response.text || "Your current workload is optimized. Focus on the Q4 strategy reviews to maintain momentum.";
  } catch (error) {
    console.error("AI Briefing Error:", error);
    return "Prioritize critical path milestones and leverage team syncs for maximum velocity.";
  }
}

/**
 * Provides technical advice for a specific task using a more reasoning-heavy model.
 */
export async function getTechnicalStrategy(taskTitle: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Provide 3 elite-level technical implementation strategies for: "${taskTitle}". 
      Format as Markdown bullet points. Be specific and expert-oriented.`,
      config: {
        thinkingConfig: { thinkingBudget: 2000 }
      }
    });
    return response.text;
  } catch (error) {
    return "• Standardize interface protocols\n• Audit concurrency patterns\n• Optimize state propagation";
  }
}
