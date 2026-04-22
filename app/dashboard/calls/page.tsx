import { Download, ExternalLink, Search } from "lucide-react";
import { getCallsAction } from "@/lib/actions";

export default async function CallsPage() {
  const calls = await getCallsAction();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Call Logs</h1>
        <p className="mt-2 text-neutral-400">Review transcripts and AI analysis of your conversations.</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input 
            type="text" 
            placeholder="Search calls..." 
            className="w-full rounded-xl border border-white/10 bg-neutral-900/50 py-2 pl-10 pr-4 text-sm text-white placeholder-neutral-500 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors">
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/30 backdrop-blur-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/5 bg-white/5 text-neutral-400 uppercase text-[10px] font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Agent</th>
              <th className="px-6 py-4">Caller</th>
              <th className="px-6 py-4">Duration</th>
              <th className="px-6 py-4">Sentiment</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {calls.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-neutral-500 italic">
                  No call logs found.
                </td>
              </tr>
            ) : (
              calls.map((call) => (
                <tr key={call.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{(call as any).agent?.name || 'Unknown'}</td>
                  <td className="px-6 py-4 text-neutral-400">{call.from}</td>
                  <td className="px-6 py-4 text-neutral-400">{call.duration ? `${Math.floor(call.duration / 60)}m ${call.duration % 60}s` : '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-tight ${
                      (call.analysis as any)?.sentiment === 'Positive' ? 'bg-emerald-500/10 text-emerald-400' : 
                      (call.analysis as any)?.sentiment === 'Neutral' ? 'bg-blue-500/10 text-blue-400' : 'text-neutral-600'
                    }`}>
                      {(call.analysis as any)?.sentiment || '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-400">{new Date(call.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${call.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <span className="text-white capitalize">{call.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="rounded-lg p-2 text-neutral-500 hover:bg-white/5 hover:text-white transition-all">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
