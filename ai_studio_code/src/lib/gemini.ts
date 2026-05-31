import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeSwing(fileData: string, mimeType: string) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `You are a professional golf coach and biomechanics expert. 
Your goal is to provide a detailed, technical, yet encouraging analysis of a golfer's swing from an image or video.

Focus on:
1. **Setup & Posture**: Spine angle, knee flex, alignment.
2. **Backswing**: Rotation, club plane, weight transfer.
3. **Downswing & Impact**: Squat/lead, extension, hand position at impact.
4. **Follow-through**: Balance, extension.
5. **Key Metrics**: Estimated rotation, tempo, and spine angle stability.

Format your response using professional headers. Provide clear "Good Points" and "Areas for Improvement". 
Finally, suggest 3 specific search queries for YouTube videos or articles that would help based on your findings (e.g., "drill for shallowing the club", "improving hip rotation in backswing").`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              data: fileData.split(',')[1], // Remove the data:image/png;base64, part
              mimeType: mimeType,
            },
          },
          { text: "Please analyze my golf swing and provide improvement advice." },
        ],
      },
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}
