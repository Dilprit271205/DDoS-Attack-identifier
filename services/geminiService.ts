
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const analyzeAttackTraffic = async (attackData: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve(`**Development Mode:** No API Key found.
    
    **Simulated Analysis:**
    - **Attack Type:** Likely a UDP or ICMP flood based on the high packet count.
    - **Mitigation Steps:**
      1. \`Rate Limiting\`: Implement stricter rate limits on the edge routers.
      2. \`IP Blacklisting\`: Identify and block source IPs contributing most to the traffic.
      3. \`Traffic Scrubbing\`: Divert traffic through a specialized DDoS mitigation service.`);
  }

  try {
    const prompt = `
      You are a senior cybersecurity analyst providing a concise, real-time threat analysis for a monitoring dashboard.
      Analyze the following simulated DDoS attack report. 
      Do not mention that it is simulated.
      Provide a brief summary, identify the likely attack vector, and list three concrete, actionable mitigation steps.
      Format the response using Markdown with bolding for titles and bullet points for lists.

      **Attack Report:**
      ${attackData}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to get analysis from Gemini API.');
  }
};