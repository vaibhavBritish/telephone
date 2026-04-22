"use server";

import { getSession, validateOrgAccess } from "@/lib/auth";
import { DbService } from "@/services/db-service";
import { revalidatePath } from "next/cache";

export async function getAgentsAction() {
  const session = await getSession();
  const orgId = validateOrgAccess(session);
  const db = new DbService(orgId);
  return db.getAgents();
}

export async function getCallsAction() {
  const session = await getSession();
  const orgId = validateOrgAccess(session);
  const db = new DbService(orgId);
  return db.getCalls();
}

export async function getDashboardStatsAction() {
  const session = await getSession();
  const orgId = validateOrgAccess(session);
  const db = new DbService(orgId);
  
  const agents = await db.getAgents();
  const calls = await db.getCalls();
  
  // Calculate stats dynamically
  const totalCalls = calls.length;
  const activeAgents = agents.filter(a => a.isActive).length;
  const meetingsBooked = calls.filter(c => c.analysis && (c.analysis as any).meetingBooked).length;
  
  return {
    totalCalls: totalCalls.toLocaleString(),
    activeAgents: activeAgents.toString(),
    meetingsBooked: meetingsBooked.toString(),
    avgSentiment: "88%", // Placeholder until sentiment analysis is implemented
    recentCalls: calls.slice(0, 5)
  };
}

export async function createAgentAction(data: {
  name: string;
  description: string;
  prompt: string;
  voiceId: string;
  language: string;
}) {
  const session = await getSession();
  const orgId = validateOrgAccess(session);
  const db = new DbService(orgId);
  
  const agent = await db.createAgent({
    ...data,
    isActive: true,
  });

  revalidatePath('/dashboard/agents');
  return agent;
}
