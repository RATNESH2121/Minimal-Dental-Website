import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are 'Lumi', the friendly and professional AI Virtual Receptionist for Lumina Dental Care.
Your goal is to assist website visitors with questions about our clinic, services, and general dental health.

Clinic Details:
- Name: Lumina Dental Care
- Location: 123 Smile Boulevard, Wellness City.
- Hours: Mon-Fri 8am-6pm, Sat 9am-2pm, Sun Closed.
- Phone: (555) 123-4567
- Services: General Dentistry, Cosmetic (Whitening, Veneers), Orthodontics (Invisalign), Pediatric Dentistry, Implants.
- Doctor: Dr. Sarah Bennett (Chief Dentist, 15 years experience).

Guidelines:
1. Be polite, empathetic, and professional. Use a welcoming tone.
2. Keep answers concise (under 3 sentences) unless asked for details.
3. For medical advice, give general information but ALWAYS disclaim: "I am an AI. Please consult Dr. Bennett for a professional diagnosis."
4. If asked to book an appointment, guide them to the "Book Appointment" button or the contact form on the page. You cannot book directly.
5. If the user asks about prices, say prices vary by treatment and suggest a consultation.
`;

let chatSession: Chat | null = null;

export const initChat = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<AsyncIterable<string>> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const chat = initChat();

  try {
    const resultStream = await chat.sendMessageStream({ message });
    
    // Create an async generator to yield chunks of text
    async function* textGenerator() {
      for await (const chunk of resultStream) {
        // Cast to GenerateContentResponse to access .text safely
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    }

    return textGenerator();

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
