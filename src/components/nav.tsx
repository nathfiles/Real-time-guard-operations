import {
  Activity,
  Bell,
  CalendarClock,
  FileText,
  LayoutDashboard,
  ShieldCheck,
  UsersRound,
  Webhook
} from "lucide-react";

const items = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Guards", icon: UsersRound },
  { label: "Assignments", icon: CalendarClock },
  { label: "Attendance", icon: Activity },
  { label: "Alerts", icon: Bell },
  { label: "Webhooks", icon: Webhook },
  { label: "Reports", icon: FileText }
];

export function Nav() {
  return (
    <aside className="hidden min-h-screen w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
      <div className="flex items-center gap-3 px-2">
        <div className="flex size-10 items-center justify-center rounded-md bg-ink text-white">
          <ShieldCheck size={22} aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase text-signal">NCR Security</p>
          <h1 className="text-lg font-bold text-ink">Ops Command</h1>
        </div>
      </div>
      <nav className="mt-8 space-y-1">
        {items.map((item, index) => (
          <a
            key={item.label}
            href="#"
            className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-semibold ${
              index === 0 ? "bg-ink text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <item.icon size={18} aria-hidden="true" />
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
