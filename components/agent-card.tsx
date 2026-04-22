"use client";

import { MoreVertical, Phone, Play, Settings, Copy, Check } from "lucide-react";
import { useState } from "react";
import LiveTestDrawer from "./live-test-drawer";

export default function AgentCard({ agent }: { agent: any }) {
  const [copied, setCopied] = useState(false);
  const [isTestOpen, setIsTestOpen] = useState(false);

  const copyId = () => {
    navigator.clipboard.writeText(agent.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="group relative rounded-2xl border border-white/5 bg-neutral-900/50 p-6 transition-all hover:bg-neutral-900/80 hover:border-purple-500/30">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{agent.name}</h3>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">{agent.role}</p>
            </div>
          </div>
          <button className="text-neutral-500 hover:text-white transition-colors">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <p className="text-sm text-neutral-400 line-clamp-2">
            {agent.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${agent.isActive ? 'bg-emerald-500' : 'bg-neutral-600'}`} />
              <span className="text-xs font-medium text-neutral-300">
                {agent.isActive ? 'Active' : 'Draft'}
              </span>
            </div>
            
            <button 
              onClick={copyId}
              className="flex items-center gap-1.5 rounded-md bg-white/5 px-2 py-1 text-[10px] font-mono text-neutral-400 hover:bg-white/10 hover:text-white transition-all"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
              {agent.id.substring(0, 8)}...
            </button>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button 
            onClick={() => setIsTestOpen(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-black transition-all hover:bg-neutral-200"
          >
            <Play className="h-4 w-4" />
            Live Test
          </button>
          <button className="flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white transition-all hover:bg-white/10">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>

      <LiveTestDrawer 
        agent={agent} 
        isOpen={isTestOpen} 
        onClose={() => setIsTestOpen(false)} 
      />
    </>
  );
}
