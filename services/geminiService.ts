import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getTroubleshootingAdvice = async (errorMsg: string): Promise<string> => {
  const client = getClient();
  if (!client) return "AI service unavailable. Please check API key.";

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User encountered error in Mobile Flash V2 app: "${errorMsg}". 
      Provide a short, helpful, 1-sentence tip on how to resolve this specific error within a mobile firmware flashing context. 
      Keep it professional and concise.`,
    });
    return response.text || "No advice available.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to retrieve AI assistance at this time.";
  }
};