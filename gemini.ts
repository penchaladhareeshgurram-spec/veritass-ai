import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export type AnalysisType = "text" | "image" | "video";

export interface AnalysisResult {
  isFake: boolean;
  confidence: number;
  reasoning: string;
  evidence: string[];
  metadata?: any;
}

export async function analyzeContent(
  type: AnalysisType,
  content: string | File,
  additionalContext?: string
): Promise<AnalysisResult> {
  const model = "gemini-3-flash-preview";
  
  let prompt = "";
  let parts: any[] = [];

  if (type === "text") {
    prompt = `Analyze the following text for misinformation, fake news, or AI-generated content. 
    Provide a confidence score (0-100) where 100 is definitely fake.
    Text: "${content}"
    ${additionalContext ? `Context: ${additionalContext}` : ""}
    
    Return the result in JSON format with the following schema:
    {
      "isFake": boolean,
      "confidence": number,
      "reasoning": string,
      "evidence": string[]
    }`;
    parts.push({ text: prompt });
  } else if (type === "image" || type === "video") {
    // For images/videos, we expect a base64 string or File
    // In this implementation, we'll assume the caller provides a base64 string for simplicity
    const base64Data = typeof content === "string" ? content : await fileToBase64(content);
    const mimeType = typeof content === "string" ? "image/jpeg" : content.type;

    prompt = `Analyze this ${type} for signs of manipulation, deepfake technology, or AI generation.
    Look for artifacts, inconsistent lighting, unnatural movements (if video), or metadata anomalies.
    Provide a confidence score (0-100) where 100 is definitely fake.
    
    Return the result in JSON format with the following schema:
    {
      "isFake": boolean,
      "confidence": number,
      "reasoning": string,
      "evidence": string[]
    }`;

    parts.push({
      inlineData: {
        data: base64Data.split(",")[1] || base64Data,
        mimeType: mimeType,
      },
    });
    parts.push({ text: prompt });
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isFake: { type: Type.BOOLEAN },
            confidence: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
            evidence: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["isFake", "confidence", "reasoning", "evidence"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze content. Please try again.");
  }
}

async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}
