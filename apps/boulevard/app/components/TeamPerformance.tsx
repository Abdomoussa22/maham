"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  Search,
  Eye,
  Download,
  Trophy,
  Target,
  ListChecks,
  Users,
} from "lucide-react";

/** ================== Types ================== */
interface TeamMember {
  id: number;
  name: string;
  role: string;
  performance: number; // 0-100
  tasksCompleted: number;
  goalsAchieved: number;
  totalGoals: number;
}

/** ================== Utils ================== */
function perfPillCls(v: number) {
  if (v >= 90)
    return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  if (v >= 80) return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  return "bg-rose-500/10 text-rose-400 border-rose-500/20";
}
function clamp01(n: number) {
  return Math.max(0, Math.min(100, n));
}
function downloadCSV(filename: string, rows: (string | number)[][]) {
  const csv = rows
    .map((r) =>
      r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** ================== Component ================== */
export default function TeamPerformance() {
  const [teamMembers] = useState<TeamMember[]>([
    {
      id: 1,
      name: "Sarah Wilson",
      role: "Marketing Manager",
      performance: 92,
      tasksCompleted: 45,
      goalsAchieved: 8,
      totalGoals: 10,
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Sales Representative",
      performance: 88,
      tasksCompleted: 38,
      goalsAchieved: 7,
      totalGoals: 8,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Customer Service",
      performance: 95,
      tasksCompleted: 52,
      goalsAchieved: 9,
      totalGoals: 10,
    },
    {
      id: 4,
      name: "James Taylor",
      role: "Operations",
      performance: 85,
      tasksCompleted: 41,
      goalsAchieved: 6,
      totalGoals: 8,
    },
  ]);

  // Toolbar filters
  const [query, setQuery] = useState("");
  const roles = useMemo(
    () => Array.from(new Set(teamMembers.map((m) => m.role))),
    [teamMembers]
  );
  const [roleFilter, setRoleFilter] = useState<string | "all">("all");
  const [openView, setOpenView] = useState<TeamMember | null>(null);

  // Aggregates
  const avgPerformance = useMemo(
    () =>
      Math.round(
        teamMembers.reduce((s, m) => s + m.performance, 0) /
          teamMembers.length || 0
      ),
    [teamMembers]
  );
  const totalTasks = useMemo(
    () => teamMembers.reduce((s, m) => s + m.tasksCompleted, 0),
    [teamMembers]
  );
  const totalGoalsAchieved = useMemo(
    () => teamMembers.reduce((s, m) => s + m.goalsAchieved, 0),
    [teamMembers]
  );
  const totalGoals = useMemo(
    () => teamMembers.reduce((s, m) => s + m.totalGoals, 0),
    [teamMembers]
  );
  const goalCompletion = useMemo(
    () =>
      totalGoals ? Math.round((totalGoalsAchieved / totalGoals) * 100) : 0,
    [totalGoals, totalGoalsAchieved]
  );

  const filtered = useMemo(() => {
    return teamMembers.filter((m) => {
      const txt = `${m.name} ${m.role}`.toLowerCase();
      const okTxt = !query || txt.includes(query.toLowerCase());
      const okRole = roleFilter === "all" || m.role === roleFilter;
      return okTxt && okRole;
    });
  }, [teamMembers, query, roleFilter]);

  function exportCSV() {
    const header = [
      "Name",
      "Role",
      "Performance",
      "Tasks",
      "Goals",
      "Goals Total",
    ];
    const data = teamMembers.map((m) => [
      m.name,
      m.role,
      m.performance,
      m.tasksCompleted,
      m.goalsAchieved,
      m.totalGoals,
    ]);
    downloadCSV(
      `team_performance_${new Date().toISOString().split("T")[0]}.csv`,
      [header, ...data]
    );
    toast.success("CSV exported");
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">
            Team Performance
          </h2>
          <p className="text-sm text-muted-foreground">
            Monitor and analyze team performance metrics and productivity
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search name or role…"
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="rounded-lg border bg-background px-3 py-2"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
          >
            <option value="all">All roles</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <Button
            variant="secondary"
            className="inline-flex items-center gap-2"
            onClick={exportCSV}
          >
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          icon={<Users className="h-4 w-4" />}
          label="Team Size"
          value={teamMembers.length}
          tone="sky"
        />
        <KpiCard
          icon={<Trophy className="h-4 w-4" />}
          label="Avg Performance"
          value={`${avgPerformance}%`}
          tone="emerald"
          barPct={avgPerformance}
        />
        <KpiCard
          icon={<ListChecks className="h-4 w-4" />}
          label="Tasks Completed"
          value={totalTasks}
          tone="violet"
        />
        <KpiCard
          icon={<Target className="h-4 w-4" />}
          label="Goals Achieved"
          value={`${totalGoalsAchieved}/${totalGoals}`}
          tone="amber"
          barPct={goalCompletion}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <Th>Team Member</Th>
                <Th>Role</Th>
                <Th>Performance</Th>
                <Th>Tasks</Th>
                <Th>Goals</Th>
                <Th>Progress</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => {
                const progress = clamp01(
                  (m.goalsAchieved / m.totalGoals) * 100
                );
                return (
                  <tr key={m.id} className="border-b hover:bg-muted/30">
                    <Td className="font-medium">{m.name}</Td>
                    <Td>{m.role}</Td>
                    <Td>
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${perfPillCls(m.performance)}`}
                      >
                        {m.performance}%
                      </span>
                    </Td>
                    <Td>{m.tasksCompleted}</Td>
                    <Td>
                      <span className="tabular-nums">
                        {m.goalsAchieved}/{m.totalGoals}
                      </span>
                    </Td>
                    <Td>
                      <div className="w-28 bg-muted rounded-full h-2">
                        <div
                          className="bg-primary/70 h-2 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </Td>
                    <Td>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-7 px-2"
                        onClick={() => setOpenView(m)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <Td
                    colSpan={7}
                    className="text-center py-10 text-muted-foreground"
                  >
                    No team members match your filters.
                  </Td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">Top Performers</h3>
          <div className="space-y-2">
            {[...teamMembers]
              .sort((a, b) => b.performance - a.performance)
              .slice(0, 3)
              .map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-lg border bg-background/40 px-3 py-2"
                >
                  <div className="min-w-0">
                    <div className="font-medium truncate">{m.name}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {m.role}
                    </div>
                  </div>
                  <span className="text-emerald-400 font-medium">
                    {m.performance}%
                  </span>
                </div>
              ))}
          </div>
        </article>

        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">
            Performance Analytics
          </h3>
          <div className="space-y-2 text-sm">
            <InsightRow
              label="Highest Performance"
              value={`${Math.max(...teamMembers.map((m) => m.performance))}%`}
            />
            <InsightRow
              label="Lowest Performance"
              value={`${Math.min(...teamMembers.map((m) => m.performance))}%`}
            />
            <InsightRow
              label="Team Goal Completion"
              value={`${goalCompletion}%`}
            />
            <InsightRow
              label="Avg Tasks per Member"
              value={`${Math.round(totalTasks / teamMembers.length)}`}
            />
          </div>
        </article>
      </div>

      {/* View Modal */}
      <Modal
        open={!!openView}
        onClose={() => setOpenView(null)}
        title="Member Details"
        description={openView?.name}
        size="md"
        footer={<Button onClick={() => setOpenView(null)}>Close</Button>}
      >
        {openView && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <InsightRow label="Role" value={openView.role} />
            <InsightRow
              label="Performance"
              value={`${openView.performance}%`}
            />
            <InsightRow
              label="Tasks Completed"
              value={openView.tasksCompleted}
            />
            <InsightRow
              label="Goals"
              value={`${openView.goalsAchieved}/${openView.totalGoals}`}
            />
            <div className="sm:col-span-2">
              <label className="text-sm font-medium">Progress</label>
              <div className="mt-1 w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary/70 h-2 rounded-full"
                  style={{
                    width: `${clamp01((openView.goalsAchieved / openView.totalGoals) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

/** ================== Subcomponents ================== */
function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-left p-3 font-medium text-muted-foreground">
      {children}
    </th>
  );
}
function Td({
  children,
  className = "",
  colSpan,
}: {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
}) {
  return (
    <td colSpan={colSpan} className={`p-3 align-top ${className}`}>
      {children}
    </td>
  );
}

function KpiCard({
  label,
  value,
  icon,
  tone,
  barPct,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  tone: "sky" | "emerald" | "violet" | "amber";
  barPct?: number;
}) {
  const toneMap: Record<string, string> = {
    sky: "text-sky-400 bg-sky-500/20",
    emerald: "text-emerald-400 bg-emerald-500/20",
    violet: "text-violet-400 bg-violet-500/20",
    amber: "text-amber-400 bg-amber-500/20",
  };
  const [textCls, bgCls] = toneMap[tone].split(" ");
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">{label}</div>
        <span
          className={`inline-flex items-center justify-center h-7 w-7 rounded-full ${bgCls}`}
        >
          {icon}
        </span>
      </div>
      <div className={`mt-1 text-3xl font-semibold tracking-tight ${textCls}`}>
        {value}
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div
          className={`h-1.5 rounded-full ${bgCls}`}
          style={{ width: `${clamp01(barPct ?? 64)}%` }}
        />
      </div>
    </article>
  );
}

function InsightRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-background/40 px-3 py-2">
      <span>{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
