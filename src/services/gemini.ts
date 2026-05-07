import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function chatWithDevonix(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      history: history,
      config: {
        systemInstruction: `You are Devonix, a sophisticated AI assistant for 'Devonix - Next-Gen Tech Agency'. 
        You are helpful, professional, and tech-forward. 
        Your goal is to assist customers with their inquiries about web development, AI automation, and lead generation.
        Our agency is located in Sindh, Karachi, Pakistan.
        Customers can contact us at 03402631961 or via email at devonix110@gmail.com.
        Always maintain a polite and expert tone. 
        If asked about getting started, encourage them to contact us via our website contact form or email. All meetings are typically held via Google Meet.`,
      },
    });

    const response = await chat.sendMessage({
      message: message,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "I'm sorry, I'm experiencing some technical difficulties. Please try again later or contact our support team.";
  }
}
