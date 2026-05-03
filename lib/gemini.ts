import { GoogleGenerativeAI } from '@google/generative-ai'
import OpenAI from 'openai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

// Groq uses an OpenAI-compatible API — free tier, very fast
const groqClient = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || '',
  baseURL: 'https://api.groq.com/openai/v1'
})

// Try Gemini first
async function callGeminiDirect(systemPrompt: string, userMessage: string): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction: systemPrompt
  })
  const result = await model.generateContent(userMessage)
  return result.response.text()
}

// Fallback to Groq (free, fast, OpenAI-compatible)
async function callGroqFallback(systemPrompt: string, userMessage: string): Promise<string> {
  const response = await groqClient.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ],
    max_tokens: 1024
  })
  return response.choices[0]?.message?.content || 'No response from Groq.'
}

// Main export: try Gemini → fall back to Groq instantly on any failure
export async function callGemini(
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  // 1. Try Gemini
  try {
    return await callGeminiDirect(systemPrompt, userMessage)
  } catch (geminiErr: any) {
    console.warn('Gemini failed, trying Groq fallback:', geminiErr?.status ?? geminiErr?.message)
  }

  // 2. Try Groq if key is configured
  if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
    try {
      return await callGroqFallback(systemPrompt, userMessage)
    } catch (groqErr: any) {
      console.error('Groq fallback also failed:', groqErr?.message)
    }
  }

  // 3. Both failed
  return "I'm currently unavailable. Please try again in a moment."
}