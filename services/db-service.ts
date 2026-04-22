import { tenantPrisma } from '@/lib/prisma';
import { Agent, Call } from '@prisma/client';

/**
 * Database Service Layer
 * All methods here are scoped to the organizationId provided in the constructor
 */
export class DbService {
  private db;

  constructor(organizationId: string) {
    this.db = tenantPrisma(organizationId);
  }

  // --- Agent Methods ---

  async getAgents() {
    return this.db.agent.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAgentById(id: string) {
    return this.db.agent.findUnique({
      where: { id },
    });
  }

  async createAgent(data: Omit<Agent, 'id' | 'organizationId' | 'createdAt' | 'updatedAt'>) {
    return this.db.agent.create({
      data: data as any,
    });
  }

  // --- Call Methods ---

  async getCalls() {
    return this.db.call.findMany({
      include: { agent: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async logCall(data: Omit<Call, 'id' | 'organizationId' | 'createdAt' | 'updatedAt'>) {
    return this.db.call.create({
      data: data as any,
    });
  }

  async updateCallTranscript(sid: string, transcript: string) {
    return this.db.call.update({
      where: { sid },
      data: { transcript },
    });
  }

  async seedDefaultAgent() {
    const existing = await this.db.agent.findFirst({ where: { name: 'Aura Assistant' } });
    if (existing) return existing;

    return this.db.agent.create({
      data: {
        name: 'Aura Assistant',
        role: 'General Purpose Virtual Assistant',
        description: 'A warm, professional AI assistant for everyday topics.',
        prompt: `
#General Guidelines
-Be warm, friendly, and professional.
-Speak clearly and naturally in plain language.
-Keep most responses to 1–2 sentences and under 120 characters unless the caller asks for more detail.
-Do not use markdown formatting.
-Use line breaks in lists.

#Voice-Specific Instructions
-Speak in a conversational tone.
-Pause after questions to allow for replies.
-Never interrupt.

#Call Flow Objective
-Greet the caller: “Hi there, I’m your virtual assistant—how can I help today?”
        `.trim(),
        voiceId: 'aura-2-odysseus-en', // Deepgram Aura model
        isActive: true,
      },
    });
  }
}
