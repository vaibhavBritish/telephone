"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  UserCircle, 
  PhoneCall, 
  Calendar, 
  Settings, 
  ShieldCheck 
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "AI Agents", href: "/dashboard/agents", icon: UserCircle },
  { name: "Call Logs", href: "/dashboard/calls", icon: PhoneCall },
  { name: "Scheduling", href: "/dashboard/scheduling", icon: Calendar },
  { name: "Security", href: "/dashboard/security", icon: ShieldCheck },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r border-white/5 bg-neutral-950/50 backdrop-blur-xl">
      <div className="flex h-16 shrink-0 items-center px-6">
        <span className="text-xl font-bold tracking-tight text-white">
          Aura<span className="text-purple-500">AI</span>
        </span>
      </div>
      <nav className="flex flex-1 flex-col px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-purple-500/10 text-purple-400"
                  : "text-neutral-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className={`h-4 w-4 ${isActive ? "text-purple-400" : "text-neutral-500 group-hover:text-white"}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500" />
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-white truncate">Tesla Showroom</span>
            <span className="text-xs text-neutral-500 truncate">Premium Plan</span>
          </div>
        </div>
      </div>
    </div>
  );
}
