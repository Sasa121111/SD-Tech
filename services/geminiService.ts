import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from "../types";

// Initialize Gemini Client
// Note: In a real production app, ensure calls are proxied through a backend to protect the key.
// Fix: Use process.env.API_KEY directly as per SDK guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCustomerInquiry = async (userText: string): Promise<AIAnalysisResult> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model: model,
      contents: `O usuário está interessado em serviços de TI da empresa 'SD Tech'. 
      Analise a seguinte mensagem do usuário: "${userText}".
      
      Nossos serviços são:
      1. Desenvolvimento Web (Sites, Landing Pages)
      2. Consultoria de TI (Hardware, Compras, Infraestrutura)
      3. Branding & Design (Logos, Identidade Visual)
      4. Marketing Digital & SEO (Posicionamento Google, Leads)
      
      Retorne um JSON categorizando a necessidade, reescrevendo a mensagem de forma formal para um e-mail, e uma pontuação de complexidade (1-10).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedService: { type: Type.STRING, description: "O serviço mais adequado da lista." },
            refinedMessage: { type: Type.STRING, description: "Uma versão polida e profissional da mensagem do usuário pronta para envio." },
            complexityScore: { type: Type.NUMBER, description: "Nível de complexidade estimado do projeto de 1 a 10." }
          },
          required: ["recommendedService", "refinedMessage", "complexityScore"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Sem resposta da IA");

    const result = JSON.parse(text) as AIAnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback in case of API error or missing key
    return {
      recommendedService: "Contato Geral",
      refinedMessage: userText,
      complexityScore: 1
    };
  }
};