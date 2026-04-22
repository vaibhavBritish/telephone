import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ChatCompletionMessageParam } from 'openai/resources/chat/completions';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');

export class AiService {
  /**
   * Generates a streaming response from Google Gemini
   */
  async getGeminiResponseStream(messages: ChatCompletionMessageParam[]) {
    const systemMessage = messages.find(m => m.role === 'system');
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash',
      systemInstruction: systemMessage?.content as string
    });
    
    const chatMessages = messages.filter(m => m.role !== 'system');
    const history = chatMessages.slice(0, -1).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content as string }],
    }));

    const chat = model.startChat({ history });
    const result = await chat.sendMessageStream(chatMessages[chatMessages.length - 1].content as string);
    return result.stream;
  }

  /**
   * Generates a non-streaming response from Google Gemini
   */
  async getGeminiResponse(messages: ChatCompletionMessageParam[]) {
    const systemMessage = messages.find(m => m.role === 'system');
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash',
      systemInstruction: systemMessage?.content as string
    });
    
    // Filter out system and ensure history starts with user
    const chatMessages = messages.filter(m => m.role !== 'system');
    
    // If the first message is from assistant, we skip it for Gemini's history 
    // because Gemini requires history to start with a user message.
    let startIndex = 0;
    while (startIndex < chatMessages.length && chatMessages[startIndex].role !== 'user') {
      startIndex++;
    }

    const history = chatMessages.slice(startIndex, -1).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content as string }],
    }));

    const chat = model.startChat({ history });
    const lastMessage = chatMessages[chatMessages.length - 1];
    
    const result = await chat.sendMessage(lastMessage.content as string);
    return {
      role: 'assistant',
      content: result.response.text(),
    };
  }

  /**
   * Generates a non-streaming response for testing/logic
   */
  async getChatResponse(messages: ChatCompletionMessageParam[]) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages,
      temperature: 0.7,
    });
    return response.choices[0].message;
  }

  /**
   * Generates a streaming response from OpenAI
   */
  async getChatResponseStream(messages: ChatCompletionMessageParam[]) {
    return openai.chat.completions.create({
      model: 'gpt-4o',
      messages,
      stream: true,
      temperature: 0.7,
    });
  }

  /**
   * System Prompt Builder
   */
  static buildSystemPrompt(agentName: string, agentDescription: string, basePrompt: string) {
    return `
# Role
You are ${agentName}, ${agentDescription}.

${basePrompt}
    `.trim();
  }
}
