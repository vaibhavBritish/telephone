import { NextRequest, NextResponse } from 'next/server';
import { getSession, validateOrgAccess } from '@/lib/auth';
import { DbService } from '@/services/db-service';
import { AiService } from '@/services/ai-service';
import { ChatCompletionMessageParam } from 'openai/resources/chat/completions';

export async function POST(req: NextRequest) {
  try {
    const session = await getSession(req);
    const orgId = validateOrgAccess(session);
    
    const { agentId, messages } = await req.json();
    
    if (!agentId || !messages) {
      return NextResponse.json({ error: 'Missing agentId or messages' }, { status: 400 });
    }

    const db = new DbService(orgId);
    const agent = await db.getAgentById(agentId);

    if (!agent) {
      return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
    }

    const ai = new AiService();
    const systemPrompt = AiService.buildSystemPrompt(agent.name, agent.description || '', agent.prompt);

    const fullMessages: ChatCompletionMessageParam[] = [
      { role: 'system', content: systemPrompt },
      ...messages
    ];

    // Use Gemini for the dashboard simulator to avoid OpenAI quota issues
    const response = await ai.getGeminiResponse(fullMessages);

    return NextResponse.json({ message: response.content });
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
