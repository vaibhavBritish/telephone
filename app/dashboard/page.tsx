import { Phone, Users, Calendar, Activity } from "lucide-react";
import { getDashboardStatsAction } from "@/lib/actions";

export default async function DashboardPage() {
  const statsData = await getDashboardStatsAction();

  const stats = [
    { name: 'Total Calls', value: statsData.totalCalls, icon: Phone, change: '+12%', changeType: 'increase' },
    { name: 'Active Agents', value: statsData.activeAgents, icon: Users, change: '0%', changeType: 'neutral' },
    { name: 'Meetings Booked', value: statsData.meetingsBooked, icon: Calendar, change: '+18%', changeType: 'increase' },
    { name: 'Avg. Sentiment', value: statsData.avgSentiment, icon: Activity, change: '+2%', changeType: 'increase' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Project Overview</h1>
        <p className="mt-2 text-neutral-400">Your voice intelligence performance at a glance.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.name} className="rounded-2xl border border-white/5 bg-neutral-900/50 p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                <item.icon className="h-5 w-5" />
              </div>
              <span className={`text-xs font-medium ${
                item.changeType === 'increase' ? 'text-emerald-400' : 'text-neutral-400'
              }`}>
                {item.change}
              </span>
            </div>
            <p className="mt-4 text-sm text-neutral-500">{item.name}</p>
            <p className="text-2xl font-bold text-white">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/5 bg-neutral-900/50 p-8">
          <h3 className="text-lg font-semibold text-white">Call Volume</h3>
          <div className="mt-8 h-48 flex items-end gap-2">
            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
              <div key={i} className="flex-1 bg-purple-500/20 rounded-t-sm hover:bg-purple-500/40 transition-all" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-4 flex justify-between text-[10px] text-neutral-500 uppercase font-bold tracking-widest">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-neutral-900/50 p-8">
          <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          <div className="mt-6 space-y-4">
            {statsData.recentCalls.length === 0 ? (
              <p className="text-sm text-neutral-500 italic">No recent activity found.</p>
            ) : (
              statsData.recentCalls.map((call, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500" />
                  <p className="text-sm text-neutral-400">
                    Call from {call.from} handled by {(call as any).agent?.name || 'Unknown'}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
