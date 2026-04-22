export default function SchedulingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Scheduling</h1>
        <p className="mt-2 text-neutral-400">Manage your calendar availability and meeting rules.</p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-neutral-900/50 p-12 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-white">No Calendars Connected</h3>
        <p className="mt-2 text-neutral-400 max-w-sm mx-auto">Connect your Google Calendar to allow your AI agents to check availability and book meetings for you.</p>
        <button className="mt-8 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">
          Connect Google Calendar
        </button>
      </div>
    </div>
  );
}
