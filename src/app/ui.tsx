import { motion } from "framer-motion";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

export function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
      {children}
    </motion.div>
  );
}

export function PageHeader({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-[26px] font-semibold tracking-[-0.03em] text-[#152f50]">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function Button({ children, variant = "primary", onClick }: { children: ReactNode; variant?: "primary" | "secondary" | "danger"; onClick?: () => void }) {
  const style = variant === "primary"
    ? "bg-[#17365D] text-white hover:bg-[#214a78] shadow-sm"
    : variant === "danger"
      ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50";
  return <button onClick={onClick} className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition ${style}`}>{children}</button>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(17,39,69,0.03)] ${className}`}>{children}</section>;
}

export function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  const style = s.includes("overdue") || s.includes("critical") || s.includes("expired")
    ? "bg-red-50 text-red-700 ring-red-600/10"
    : s.includes("due") || s.includes("warning") || s.includes("review") || s.includes("maintenance")
      ? "bg-amber-50 text-amber-700 ring-amber-600/10"
      : s.includes("available") || s.includes("completed") || s.includes("resolved") || s.includes("active")
        ? "bg-emerald-50 text-emerald-700 ring-emerald-600/10"
        : "bg-blue-50 text-blue-700 ring-blue-600/10";
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${style}`}>{status}</span>;
}

export function SearchBar({ placeholder = "Search..." }: { placeholder?: string }) {
  return (
    <label className="relative block min-w-0 flex-1">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#315B82] focus:ring-2 focus:ring-[#315B82]/10" placeholder={placeholder} />
    </label>
  );
}

export function TableToolbar({
  placeholder = "Search records...",
  search,
  onSearch,
  status,
  onStatus,
  statuses = ["All", "Available", "Issued", "Overdue", "Calibration due", "Maintenance"],
}: {
  placeholder?: string;
  search?: string;
  onSearch?: (value: string) => void;
  status?: string;
  onStatus?: (value: string) => void;
  statuses?: string[];
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row">
      {onSearch ? (
        <label className="relative block min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(event) => onSearch(event.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#315B82] focus:ring-2 focus:ring-[#315B82]/10" placeholder={placeholder} />
        </label>
      ) : <SearchBar placeholder={placeholder} />}
      <Button variant="secondary"><SlidersHorizontal className="h-4 w-4" /> Filters</Button>
      {onStatus ? (
        <label className="relative">
          <select value={status} onChange={(event) => onStatus(event.target.value)} className="h-10 appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-9 text-sm text-slate-700 outline-none">
            {statuses.map((item) => <option key={item}>{item}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </label>
      ) : <Button variant="secondary">All status <ChevronDown className="h-4 w-4" /></Button>}
    </div>
  );
}

export function Progress({ value, color = "#315B82" }: { value: number; color?: string }) {
  return <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} /></div>;
}
