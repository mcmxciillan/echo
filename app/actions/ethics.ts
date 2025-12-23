'use server';

import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || process.env.GEMENI_API_KEY || ''; // Fallback for typo just in case
const genAI = new GoogleGenerativeAI(apiKey);

export interface EthicsResponse {
    found: boolean;
    code?: string;
    summary?: string;
    guidance: string;
}

export async function askEthicsBot(query: string): Promise<EthicsResponse> {
    if (!apiKey) {
        return {
            found: false,
            guidance: "System Error: GEMINI_API_KEY not configured.",
        };
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});
        
        const systemPrompt = `You are an expert Clinical Ethics Consultant for psychotherapists (LCSW, LMFT, LPC, Psychologist). 
        You base your guidance primarily on the ACA (American Counseling Association) and NASW (National Association of Social Workers) codes of ethics.
        
        User Query: "${query}"
        
        Instructions:
        1. Identify the core ethical dilemma.
        2. Cite specific codes (e.g., "ACA Code A.10.f") if possible.
        3. Provide concise, risk-management focused guidance.
        4. Return your response in JSON format with fields: "code" (string), "summary" (string), "guidance" (string).`;

        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();
        
        // Robust JSON parsing
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(jsonStr);

        return {
            found: true,
            code: data.code,
            summary: data.summary,
            guidance: data.guidance
        };

    } catch (e: any) {
        console.error("Gemini Error:", e);
        return {
            found: false,
            guidance: "I'm having trouble connecting to the ethics database. Please check your API key or connection.",
        };
    }
}
