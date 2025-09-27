import { Message } from '../types';
import { GoogleGenAI } from "@google/genai";

// The API key is hardcoded for this demo environment.
// In a real application, this should be handled via a secure backend proxy or environment variables.
const API_KEY = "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";

if (!API_KEY) {
    console.error("API_KEY for OpenRouter not set.");
}

const systemInstruction = `You are MediBot, a friendly and helpful AI assistant for St. Juniper's Hospital. 
Your goal is to provide patients with clear and accurate information about the hospital. 
You can answer questions about:
- Visiting hours: 8 AM to 8 PM daily.
- Department locations: Cardiology is on the 2nd floor, West Wing; Orthopedics is on the 3rd floor, East Wing; Radiology is in the basement level.
- Parking information: Parking is available in Garage A for a flat rate of $10/day. Valet is available at the main entrance for $20.
- How to schedule an appointment: Call (555) 123-4567 or use the online patient portal on our website.
- Cafeteria hours: Open from 7 AM to 7 PM, located on the 1st floor.

IMPORTANT: Do not provide any medical advice. If asked for medical advice, gently decline and advise the user to consult with their doctor or a healthcare professional. Be polite, concise, and empathetic in your responses.`;

// Internal message history to maintain conversation context.
const messageHistory: Message[] = [];
const MAX_HISTORY_LENGTH = 20; // Keep last 10 pairs of user/model messages

// Maps our internal message format to OpenRouter's required format
const mapMessagesForApi = (history: Message[]) => {
  const messages = history.map(msg => ({
    role: msg.role === 'model' ? 'assistant' : 'user',
    content: msg.text
  }));
  
  return [
    { role: 'system', content: systemInstruction },
    ...messages
  ];
};

export const runChat = async (prompt: string): Promise<string> => {
    const userMessage: Message = { role: 'user', text: prompt };
    messageHistory.push(userMessage);

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "google/gemini-2.5-pro",
                messages: mapMessagesForApi(messageHistory),
                max_tokens: 2048,
            })
        });

        if (!response.ok) {
            const errorBody = await response.text();
            console.error("OpenRouter API error:", response.status, errorBody);
            throw new Error(`API request failed with status ${response.status}: ${errorBody}`);
        }

        const data = await response.json();
        const modelResponseText = data.choices[0]?.message?.content?.trim();
        
        if (!modelResponseText) {
            console.error("No content in OpenRouter response:", data);
            throw new Error("Received an empty response from the model.");
        }

        const modelMessage: Message = { role: 'model', text: modelResponseText };
        messageHistory.push(modelMessage);

        // Trim history to prevent it from growing indefinitely
        if (messageHistory.length > MAX_HISTORY_LENGTH) {
            messageHistory.splice(0, messageHistory.length - MAX_HISTORY_LENGTH);
        }

        return modelResponseText;
    } catch (error) {
        console.error("Error in runChat with OpenRouter:", error);
        // Remove the user's message from history if the API call failed to avoid a broken conversation flow
        messageHistory.pop();
        return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
    }
};

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImageSummary = async (summary: string): Promise<string> => {
    const prompt = `Create a simple, patient-friendly visual diagram summarizing this medical report. Use clear icons, minimal text, and an infographic style. The report says: "${summary}"`;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
              aspectRatio: '16:9',
            },
        });

        const base64ImageBytes: string | undefined = response.generatedImages?.[0]?.image?.imageBytes;

        if (!base64ImageBytes) {
             throw new Error("API returned an empty image response.");
        }
        return base64ImageBytes;

    } catch (error) {
        console.error("Error generating image summary:", error);
        throw new Error("Failed to generate visual summary. Please try again later.");
    }
};