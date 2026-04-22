import AgentCard from "@/components/agent-card";
import CreateAgentModal from "@/components/create-agent-modal";
import { getAgentsAction } from "@/lib/actions";

export default async function AgentsPage() {
  const agents = await getAgentsAction();

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">AI Agents</h1>
          <p className="mt-2 text-neutral-400">Deploy and manage your custom voice intelligence.</p>
        </div>
        <CreateAgentModal />
      </div>

      {agents.length === 0 ? (
        <div className="rounded-2xl border border-white/5 bg-neutral-900/50 p-12 text-center">
          <p className="text-neutral-400">No agents found. Create your first AI agent to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}
    </div>
  );
}
