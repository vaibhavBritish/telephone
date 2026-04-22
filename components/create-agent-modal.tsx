"use client";

import { useState } from "react";
import { Plus, X, Loader2 } from "lucide-react";
import { createAgentAction } from "@/lib/actions";

export default function CreateAgentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    description: "",
    prompt: "",
    language: "en-IN",
    voiceId: "aura-2-odysseus-en",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await createAgentAction({
        name: formData.name,
        description: `${formData.role}. ${formData.description}`,
        prompt: formData.prompt,
        language: formData.language,
        voiceId: formData.voiceId,
      });
      setIsOpen(false);
      setFormData({ name: "", role: "", description: "", prompt: "", language: "en-IN", voiceId: "aura-2-odysseus-en" });
    } catch (error) {
      console.error("Failed to create agent:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition-all hover:bg-purple-500 hover:scale-[1.02] active:scale-[0.98]"
      >
        <Plus className="h-4 w-4" />
        Create New Agent
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-neutral-900 p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <div>
                <h2 className="text-xl font-bold text-white">Configure AI Agent</h2>
                <p className="mt-1 text-sm text-neutral-400">Define the personality and behavior of your voice assistant.</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-400">Agent Name</label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Samantha"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-400">Professional Role</label>
                  <input
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. Sales Expert"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Short Description</label>
                <input
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="What is this agent specialized in?"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">System Prompt (Behavior Logic)</label>
                <textarea
                  required
                  rows={4}
                  value={formData.prompt}
                  onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                  placeholder="Describe how the agent should behave, respond, and handle the call..."
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-400">Language & Accent</label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none"
                  >
                    <option value="en-US">English (US)</option>
                    <option value="en-IN">English (India)</option>
                    <option value="hi-IN">Hindi (India)</option>
                    <option value="en-GB">English (UK)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-400">Voice Identity</label>
                  <select
                    value={formData.voiceId}
                    onChange={(e) => setFormData({ ...formData, voiceId: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none"
                  >
                    <option value="aura-2-odysseus-en">Aura Odysseus (Male)</option>
                    <option value="aura-2-athena-en">Aura Athena (Female)</option>
                    <option value="aura-2-hera-en">Aura Hera (Female)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  disabled={isLoading}
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition-all hover:bg-purple-500 disabled:opacity-50"
                >
                  {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  Deploy Agent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
