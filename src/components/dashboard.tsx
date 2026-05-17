"use client";

import {
  Activity,
  AlertTriangle,
  Bell,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Radio,
  Search,
  ShieldCheck,
  UserCheck,
  UsersRound,
  Webhook
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { alerts, assignments, dashboardStats, guards, webhookEvents } from "@/lib/seed";
import type { Assignment, Guard } from "@/lib/types";
import { MetricCard } from "./metric-card";
import { Nav } from "./nav";
import { StatusPill } from "./status-pill";

function guardTone(status: Guard["status"]) {
  if (status === "AVAILABLE") return "green" as const;
  if (status === "ON_DUTY") return "blue" as const;
  if (status === "OFF_DUTY") return "amber" as const;
  return "gray" as const;
}

function jobTone(status: Assignment["status"]) {
  if (status === "ACTIVE") return "green" as const;
  if (status === "ASSIGNED") return "blue" as const;
  if (status === "PENDING") return "amber" as const;
  if (status === "CANCELLED") return "red" as const;
  return "gray" as const;
}

export function Dashboard() {
  const [tick, setTick] = useState(0);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => setTick((value) => value + 1), 4000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredGuards = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return guards;
    return guards.filter((guard) =>
      [guard.name, guard.location, guard.phone, guard.status].some((value) =>
        value.toLowerCase().includes(needle)
      )
    );
  }, [query]);

  return (
    <main className="flex min-h-screen bg-[#f6f8fa]">
      <Nav />
      <section className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase text-signal">Live Command Center</p>
              <h2 className="text-2xl font-bold text-ink md:text-3xl">Real-time guard operations</h2>
            </div>
            <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
              <Radio size={17} className="animate-pulse" aria-hidden="true" />
              Live sync {tick % 2 === 0 ? "online" : "listening"}
            </div>
          </div>
        </header>

        <div className="space-y-6 px-4 py-6 md:px-8">
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
            <MetricCard label="Active jobs" value={dashboardStats.activeJobs} detail="Running shifts right now" icon={Activity} />
            <MetricCard label="Pending jobs" value={dashboardStats.pendingJobs} detail="Need guard assignment" icon={Clock3} />
            <MetricCard label="Completed" value={dashboardStats.completedJobs} detail="Closed in current cycle" icon={CheckCircle2} />
            <MetricCard label="Available guards" value={dashboardStats.availableGuards} detail="Ready for reassignment" icon={UserCheck} />
            <MetricCard label="Attendance" value={`${dashboardStats.attendanceRate}%`} detail="Today across active sites" icon={UsersRound} />
            <MetricCard label="Open alerts" value={dashboardStats.openAlerts} detail="Require action or review" icon={Bell} />
          </section>

          <section className="grid grid-dashboard gap-6">
            <div className="space-y-6">
              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-ink">Shift Board</h3>
                    <p className="text-sm text-slate-500">Assignments are structured for drag-and-drop scheduling in the next iteration.</p>
                  </div>
                  <button className="inline-flex min-h-10 items-center gap-2 rounded-md bg-ink px-4 text-sm font-semibold text-white">
                    <CalendarClock size={17} aria-hidden="true" />
                    New assignment
                  </button>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left text-sm">
                    <thead className="text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2">Job</th>
                        <th className="px-3 py-2">Location</th>
                        <th className="px-3 py-2">Shift</th>
                        <th className="px-3 py-2">Supervisor</th>
                        <th className="px-3 py-2">Guards</th>
                        <th className="px-3 py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assignments.map((assignment) => (
                        <tr key={assignment.id} className="bg-slate-50">
                          <td className="rounded-l-md px-3 py-3 font-semibold text-ink">{assignment.title}</td>
                          <td className="px-3 py-3 text-slate-600">{assignment.location}</td>
                          <td className="px-3 py-3 text-slate-600">{assignment.startTime} - {assignment.endTime}</td>
                          <td className="px-3 py-3 text-slate-600">{assignment.supervisor}</td>
                          <td className="px-3 py-3 text-slate-600">{assignment.guards.length || "Unassigned"}</td>
                          <td className="rounded-r-md px-3 py-3">
                            <StatusPill label={assignment.status} tone={jobTone(assignment.status)} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-ink">Guard Registry</h3>
                    <p className="text-sm text-slate-500">Profiles, availability, documents, and assignment history.</p>
                  </div>
                  <label className="flex min-h-10 w-full max-w-sm items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-500">
                    <Search size={16} aria-hidden="true" />
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search guards, phone, location"
                      className="min-w-0 flex-1 border-0 bg-transparent py-2 text-ink outline-none"
                    />
                  </label>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {filteredGuards.map((guard) => (
                    <article key={guard.id} className="rounded-lg border border-slate-200 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-bold text-ink">{guard.name}</h4>
                          <p className="mt-1 text-sm text-slate-500">{guard.phone}</p>
                        </div>
                        <StatusPill label={guard.status} tone={guardTone(guard.status)} />
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                        <span className="text-slate-500">Location</span>
                        <span className="font-medium text-ink">{guard.location}</span>
                        <span className="text-slate-500">Rating</span>
                        <span className="font-medium text-ink">{guard.rating}/5</span>
                        <span className="text-slate-500">Documents</span>
                        <span className="font-medium text-ink">{guard.documents.join(", ")}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-6">
              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-ink">Alerts</h3>
                  <AlertTriangle size={20} className="text-signal" aria-hidden="true" />
                </div>
                <div className="mt-4 space-y-3">
                  {alerts.map((alert) => (
                    <article key={alert.id} className="rounded-lg border border-slate-200 p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold text-ink">{alert.title}</h4>
                          <p className="mt-1 text-sm text-slate-500">{alert.location} - {alert.createdAt}</p>
                        </div>
                        <StatusPill
                          label={alert.severity}
                          tone={alert.severity === "HIGH" || alert.severity === "CRITICAL" ? "red" : alert.severity === "MEDIUM" ? "amber" : "green"}
                        />
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-ink">Webhook Intake</h3>
                  <Webhook size={20} className="text-sky" aria-hidden="true" />
                </div>
                <div className="mt-4 space-y-3">
                  {webhookEvents.map((event) => (
                    <article key={event.id} className="rounded-lg bg-slate-50 p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold text-ink">{event.type}</h4>
                          <p className="mt-1 text-sm text-slate-500">{event.source} - {event.receivedAt}</p>
                        </div>
                        <StatusPill
                          label={event.status}
                          tone={event.status === "PROCESSED" ? "green" : event.status === "QUEUED" ? "blue" : "red"}
                        />
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-md bg-ink text-white">
                    <ShieldCheck size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink">RBAC Ready</h3>
                    <p className="text-sm text-slate-500">Super Admin, Admin, Operations, Supervisor, Guard.</p>
                  </div>
                </div>
              </section>
            </aside>
          </section>
        </div>
      </section>
    </main>
  );
}
