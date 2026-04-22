import { Shield, Lock, Fingerprint, Activity } from "lucide-react";

export default function SecurityPage() {
  const features = [
    {
      title: "Tenant Isolation",
      description: "Data is cryptographically isolated at the database level. Each query is scoped to your Organization ID.",
      icon: Shield,
      status: "Active",
    },
    {
      title: "Zero Frontend Secrets",
      description: "All API keys (Twilio, OpenAI, Deepgram) are stored in secure environment variables and never exposed to the client.",
      icon: Lock,
      status: "Verified",
    },
    {
      title: "Webhook Validation",
      description: "Incoming requests from Twilio are validated using HMAC-SHA1 signatures to prevent spoofing.",
      icon: Fingerprint,
      status: "Active",
    },
    {
      title: "Rate Limiting",
      description: "Distributed rate limiting prevents API abuse and manages operational costs automatically.",
      icon: Activity,
      status: "Active",
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Security & Compliance</h1>
        <p className="mt-2 text-neutral-400">Enterprise-grade protection for your voice intelligence platform.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-2xl border border-white/5 bg-neutral-900/50 p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <feature.icon className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-400 uppercase">
                {feature.status}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-red-500/10 bg-red-500/5 p-6">
        <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider">Danger Zone</h3>
        <p className="mt-2 text-sm text-neutral-400">Revoking your Organization API key will immediately disconnect all active voice agents.</p>
        <button className="mt-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/20 transition-all">
          Revoke Organization Key
        </button>
      </div>
    </div>
  );
}
