import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function analyzeFridgeImage(imageBase64: string) {
  const model = genAI.getGenerativeModel({ 
    model: "gemma-3-27b-it"
  });

  let mimeType = "image/jpeg";
  if (imageBase64.startsWith("data:image/png")) mimeType = "image/png";
  if (imageBase64.startsWith("data:image/webp")) mimeType = "image/webp";

  const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

  const prompt = `
  You are a professional 15-minute chef. 
  Task: Look at this photo of a fridge or ingredients. 
  1. Identify all visible food items.
  2. Generate EXACTLY 3 healthy dinner recipes that can be prepared in under 15 minutes.
  
  Return ONLY a valid JSON object with this structure:
  {
    "recipes": [
      {
        "title": "Name",
        "time": "15 mins",
        "calories": 400,
        "macros": { "protein": "25g", "carbs": "30g", "fat": "12g" },
        "ingredients": ["item 1"],
        "instructions": ["Step 1"]
      }
    ]
  }
  `;

  const imagePart = {
    inlineData: {
      data: cleanBase64,
      mimeType: mimeType,
    },
  };

  try {
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    // Find the first '{' and the last '}' to extract only the JSON part
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    
    if (start === -1 || end === -1) {
      throw new Error("AI response was not valid JSON format.");
    }
    
    const jsonStr = text.substring(start, end + 1);
    return JSON.parse(jsonStr);
  } catch (error: any) {
    console.error("Gemini Processing Error:", error);
    throw new Error(error.message || "Failed to analyze ingredients.");
  }
}
