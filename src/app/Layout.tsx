import {
  Activity, Bell, Box, CalendarClock, ChevronDown, ClipboardList, FileBarChart,
  LayoutDashboard, Menu, Search, Settings, ShieldCheck, Users, Wrench, X
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";

const navigation = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Assets", to: "/assets", icon: Box },
  { label: "Transactions", to: "/transactions", icon: ClipboardList },
  { label: "Operators", to: "/operators", icon: Users },
  { label: "Calibration", to: "/calibration", icon: CalendarClock },
  { label: "Alerts", to: "/alerts", icon: Bell, count: 5 },
  { label: "Reports", to: "/reports", icon: FileBarChart },
  { label: "Users", to: "/users", icon: ShieldCheck },
  { label: "Audit Logs", to: "/audit", icon: Activity },
  { label: "Settings", to: "/settings", icon: Settings },
];

function Sidebar({ close }: { close?: () => void }) {
  return (
    <aside className="flex h-full w-[250px] flex-col bg-[#112b4b] text-white">
      <div className="flex h-[72px] items-center gap-3 border-b border-white/10 px-6">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-white text-[#17365D]"><Wrench className="h-[19px] w-[19px]" /></div>
        <div><div className="text-[17px] font-bold tracking-[0.04em]">ACT</div><div className="text-[10px] text-blue-200/70">ASSET CUSTODY SYSTEM</div></div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-blue-200/50">Workspace</p>
        {navigation.map(({ label, to, icon: Icon, count }) => (
          <NavLink key={to} to={to} onClick={close} className={({ isActive }) => `flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition ${isActive ? "bg-white/12 text-white" : "text-blue-100/70 hover:bg-white/7 hover:text-white"}`}>
            <Icon className="h-[17px] w-[17px]" strokeWidth={1.9} />
            <span className="flex-1">{label}</span>
            {count && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] text-white">{count}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg bg-white/5 px-3 py-3">
          <div className="mb-1 flex items-center justify-between text-xs"><span className="text-blue-100/70">System health</span><span className="text-emerald-300">Operational</span></div>
          <div className="h-1 rounded-full bg-white/10"><div className="h-full w-[96%] rounded-full bg-emerald-400" /></div>
        </div>
      </div>
    </aside>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const title = navigation.find((item) => item.to !== "/" && location.pathname.startsWith(item.to))?.label ?? "Dashboard";
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block"><Sidebar /></div>
      {open && <div className="fixed inset-0 z-50 lg:hidden"><button aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-950/40" /><div className="relative h-full w-[250px]"><Sidebar close={() => setOpen(false)} /><button onClick={() => setOpen(false)} className="absolute right-3 top-4 rounded-md p-2 text-white"><X className="h-5 w-5" /></button></div></div>}
      <div className="lg:pl-[250px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur md:px-7">
          <button onClick={() => setOpen(true)} className="mr-3 rounded-lg p-2 text-slate-600 lg:hidden"><Menu className="h-5 w-5" /></button>
          <div>
            <p className="text-sm font-semibold text-[#17365D]">{title}</p>
            <p className="hidden text-[11px] text-slate-400 sm:block">Central Manufacturing Facility</p>
          </div>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <button className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs text-slate-500 md:flex"><Search className="h-4 w-4" /> Quick search <kbd className="ml-5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px]">⌘ K</kbd></button>
            <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500"><Bell className="h-[17px] w-[17px]" /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white" /></button>
            <div className="mx-1 hidden h-7 w-px bg-slate-200 sm:block" />
            <button className="flex items-center gap-2 rounded-lg p-1">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#dce7f1] text-xs font-semibold text-[#17365D]">JM</span>
              <span className="hidden text-left md:block"><span className="block text-xs font-semibold text-slate-700">Jordan Miller</span><span className="block text-[10px] text-slate-400">System Administrator</span></span>
              <ChevronDown className="hidden h-4 w-4 text-slate-400 md:block" />
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-[1600px] p-4 md:p-7"><Outlet /></main>
      </div>
    </div>
  );
}
