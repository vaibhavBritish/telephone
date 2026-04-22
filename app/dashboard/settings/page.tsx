export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="mt-2 text-neutral-400">Configure your organization and workspace preferences.</p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-white/5 bg-neutral-900/50 p-6">
          <h3 className="text-lg font-semibold text-white">Organization Profile</h3>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-neutral-400 font-medium">Organization Name</label>
              <input type="text" defaultValue="Tesla Showroom" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-neutral-400 font-medium">Workspace URL</label>
              <input type="text" defaultValue="tesla-showroom.aura.ai" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-white focus:border-purple-500/50 focus:outline-none" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-neutral-900/50 p-6">
          <h3 className="text-lg font-semibold text-white">Billing Plan</h3>
          <div className="mt-4 flex items-center justify-between p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
            <div>
              <p className="font-semibold text-white">Premium Enterprise</p>
              <p className="text-sm text-neutral-400">Unlimited AI agents and calls.</p>
            </div>
            <button className="text-sm font-semibold text-purple-400 hover:text-purple-300">Upgrade Plan</button>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-all">Cancel</button>
        <button className="rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Save Changes</button>
      </div>
    </div>
  );
}
