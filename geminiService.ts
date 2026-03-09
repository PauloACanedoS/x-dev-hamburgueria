
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIPromotion = async (location: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Crie uma frase curta e impactante de marketing para o restaurante "X dev" em ${location}. 
      O tom deve ser gourmet, elegante, inspirado no estilo do Madero, mas com foco na região de Quatro Barras e seus atrativos naturais como o Morro do Anhangava. 
      Retorne apenas a frase em português.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    return response.text || "O melhor sabor da Serra do Mar, agora em Quatro Barras.";
  } catch (error) {
    console.error("Error generating AI promotion:", error);
    return "X dev: Experiência gastronômica única ao pé da Serra.";
  }
};

export const getMarketAnalysis = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Atue como um cientista de dados gastronômico. Analise o mercado de hambúrgueres gourmet na Região Metropolitana de Curitiba, especificamente em Quatro Barras (região serrana, clima frio, foco em turismo de aventura). 
      Forneça um parágrafo curto de insights sobre por que sabores como pinhão e mel local são tendências para 2024. Use um tom profissional e tech.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "Análise indisponível no momento.";
  } catch (error) {
    return "Tendência de crescimento sólido baseada no fluxo turístico do Morro do Anhangava e valorização de insumos regionais.";
  }
};
