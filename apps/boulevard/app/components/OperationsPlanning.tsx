"use client";

import * as React from "react";
import { useState, useMemo } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  Wallet,
  Gauge,
  Workflow,
  Search,
} from "lucide-react";

// ========= Types =========
interface OperationPlan {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  priority: "high" | "medium" | "low";
  status: "planning" | "in-progress" | "completed" | "on-hold";
  assignedTeam: string;
  budget: number;
  progress: number; // 0..100
}

const PRIORITY_OPTIONS: Array<OperationPlan["priority"]> = [
  "high",
  "medium",
  "low",
];
const STATUS_OPTIONS: Array<OperationPlan["status"]> = [
  "planning",
  "in-progress",
  "completed",
  "on-hold",
];

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return d;
  }
}

export default function OperationsPlanning() {
  // seed (نفس بياناتك)
  const [plans, setPlans] = useState<OperationPlan[]>([
    {
      id: 1,
      title: "Q1 Maintenance Schedule",
      description: "Routine maintenance for all zones",
      startDate: "2024-01-01",
      endDate: "2024-03-31",
      priority: "high",
      status: "in-progress",
      assignedTeam: "Maintenance",
      budget: 15000,
      progress: 65,
    },
    {
      id: 2,
      title: "Summer Event Preparation",
      description: "Prepare boulevard for summer events",
      startDate: "2024-05-01",
      endDate: "2024-06-30",
      priority: "medium",
      status: "planning",
      assignedTeam: "Events",
      budget: 25000,
      progress: 20,
    },
    {
      id: 3,
      title: "Security System Upgrade",
      description: "Upgrade CCTV and security systems",
      startDate: "2024-02-15",
      endDate: "2024-04-15",
      priority: "high",
      status: "in-progress",
      assignedTeam: "IT & Security",
      budget: 40000,
      progress: 45,
    },
  ]);

  // Filters
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<
    "all" | OperationPlan["priority"]
  >("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | OperationPlan["status"]
  >("all");

  // Modals
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<OperationPlan | null>(null);
  const [openDelete, setOpenDelete] = useState<OperationPlan | null>(null);

  // Form
  const emptyForm: Omit<OperationPlan, "id"> = {
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    priority: "medium",
    status: "planning",
    assignedTeam: "",
    budget: 0,
    progress: 0,
  };
  const [form, setForm] = useState<Omit<OperationPlan, "id">>(emptyForm);

  function beginCreate() {
    setForm(emptyForm);
    setOpenCreate(true);
  }
  function beginEdit(plan: OperationPlan) {
    const { id, ...rest } = plan;
    setForm(rest);
    setOpenEdit(plan);
  }

  function saveCreate() {
    if (!form.title || !form.startDate || !form.endDate) {
      toast.error({
        title: "Missing data",
        description: "Title, start and end dates are required",
      });
      return;
    }
    if (new Date(form.startDate) > new Date(form.endDate)) {
      toast.error({
        title: "Invalid dates",
        description: "Start date must be before end date",
      });
      return;
    }
    setPlans((prev) => [{ id: Date.now(), ...form }, ...prev]);
    setOpenCreate(false);
    toast.success("Plan created");
  }
  function saveEdit() {
    if (!openEdit) return;
    if (!form.title || !form.startDate || !form.endDate) {
      toast.error({
        title: "Missing data",
        description: "Title, start and end dates are required",
      });
      return;
    }
    if (new Date(form.startDate) > new Date(form.endDate)) {
      toast.error({
        title: "Invalid dates",
        description: "Start date must be before end date",
      });
      return;
    }
    setPlans((prev) =>
      prev.map((p) => (p.id === openEdit.id ? { ...p, ...form } : p))
    );
    setOpenEdit(null);
    toast.success("Plan updated");
  }
  function confirmDelete() {
    if (!openDelete) return;
    setPlans((prev) => prev.filter((p) => p.id !== openDelete.id));
    setOpenDelete(null);
    toast.success("Plan deleted");
  }

  const filtered = useMemo(() => {
    const list = plans.filter((p) => {
      const text =
        `${p.title} ${p.description} ${p.assignedTeam}`.toLowerCase();
      const okText = !query || text.includes(query.toLowerCase());
      const okPriority =
        priorityFilter === "all" || p.priority === priorityFilter;
      const okStatus = statusFilter === "all" || p.status === statusFilter;
      return okText && okPriority && okStatus;
    });
    // ترتيب افتراضي حسب تاريخ البداية (الأقرب أولاً)
    return [...list].sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  }, [plans, query, priorityFilter, statusFilter]);

  // KPIs
  const totalPlans = plans.length;
  const activePlans = plans.filter((p) => p.status === "in-progress").length;
  const totalBudget = plans.reduce((sum, p) => sum + p.budget, 0);
  const avgProgress = plans.length
    ? plans.reduce((s, p) => s + p.progress, 0) / plans.length
    : 0;

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header + Filters */}
      <div className="space-y-4 border-b pb-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">
              Operations Planning
            </h2>
            <p className="text-sm text-muted-foreground">
              Plan, schedule, and manage operational activities for the
              boulevard
            </p>
          </div>
          <Button
            onClick={beginCreate}
            className="inline-flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Create Plan
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,160px,180px] gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search title, team, or description…"
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="rounded-lg border bg-background px-3 py-2 capitalize"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
          >
            <option value="all">All priorities</option>
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            className="rounded-lg border bg-background px-3 py-2 capitalize"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
          >
            <option value="all">All statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard
          icon={<Workflow className="h-4 w-4" />}
          title="Total Plans"
          value={totalPlans}
          tint="bg-blue-500/5 text-blue-600"
        />
        <KpiCard
          icon={<Gauge className="h-4 w-4" />}
          title="In Progress"
          value={activePlans}
          tint="bg-purple-500/5 text-purple-600"
        />
        <KpiCard
          icon={<Wallet className="h-4 w-4" />}
          title="Total Budget"
          value={`$${totalBudget.toLocaleString()}`}
          tint="bg-emerald-500/5 text-emerald-600"
        />
        <KpiCard
          icon={<CalendarDays className="h-4 w-4" />}
          title="Avg Progress"
          value={`${avgProgress.toFixed(0)}%`}
          tint="bg-orange-500/5 text-orange-600"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((plan) => (
          <article
            key={plan.id}
            className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base font-semibold truncate">
                  {plan.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {plan.description || "—"}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-y-1 text-sm">
                  <div>
                    <span className="font-medium">Timeline:</span>{" "}
                    {formatDate(plan.startDate)} → {formatDate(plan.endDate)}
                  </div>
                  <div>
                    <span className="font-medium">Team:</span>{" "}
                    {plan.assignedTeam}
                  </div>
                  <div>
                    <span className="font-medium">Budget:</span> $
                    {plan.budget.toLocaleString()}
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <BadgePriority value={plan.priority} />
                    <BadgeStatus value={plan.status} />
                  </div>
                </div>

                <div className="mt-3 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{plan.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${plan.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5" />
                <span className="ms-1">{formatDate(plan.startDate)}</span>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="inline-flex items-center gap-2"
                onClick={() => beginEdit(plan)}
              >
                <Pencil className="h-4 w-4" /> Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                className="inline-flex items-center gap-2"
                onClick={() => setOpenDelete(plan)}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border bg-background/40 p-8 text-center text-muted-foreground">
          No plans match your filters.
        </div>
      )}

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Create New Plan"
        description="Define a new operational plan and timeline"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button onClick={saveCreate}>Create</Button>
          </>
        }
      >
        <PlanForm
          form={form}
          setForm={setForm}
          onSubmit={saveCreate}
          submitLabel="Create Plan"
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Plan"
        description={openEdit?.title}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenEdit(null)}>
              Cancel
            </Button>
            <Button onClick={saveEdit}>Save changes</Button>
          </>
        }
      >
        <PlanForm
          form={form}
          setForm={setForm}
          onSubmit={saveEdit}
          submitLabel="Save Changes"
        />
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete plan?"
        description={
          openDelete
            ? `This will permanently delete “${openDelete.title}”.`
            : undefined
        }
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenDelete(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          You can’t undo this action.
        </p>
      </Modal>
    </section>
  );
}

/* ============ Subcomponents ============ */

function KpiCard({
  icon,
  title,
  value,
  tint,
}: {
  icon: React.ReactNode;
  title: string;
  value: number | string;
  tint: string;
}) {
  return (
    <div className={`p-5 rounded-xl border ${tint}`}>
      <div className="flex items-center gap-2">
        {icon}
        <h3 className="text-sm font-medium">{title}</h3>
      </div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
    </div>
  );
}

function BadgePriority({ value }: { value: OperationPlan["priority"] }) {
  const cls =
    value === "high"
      ? "bg-red-500/10 text-red-600 border-red-500/20"
      : value === "medium"
        ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
        : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${cls}`}
    >
      {value}
    </span>
  );
}

function BadgeStatus({ value }: { value: OperationPlan["status"] }) {
  const cls =
    value === "in-progress"
      ? "bg-purple-500/10 text-purple-600 border-purple-500/20"
      : value === "planning"
        ? "bg-blue-500/10 text-blue-600 border-blue-500/20"
        : value === "completed"
          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
          : "bg-muted text-muted-foreground border-border";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${cls}`}
    >
      {value}
    </span>
  );
}

function PlanForm({
  form,
  setForm,
  onSubmit,
  submitLabel,
}: {
  form: Omit<OperationPlan, "id">;
  setForm: React.Dispatch<React.SetStateAction<Omit<OperationPlan, "id">>>;
  onSubmit: () => void;
  submitLabel: string;
}) {
  return (
    <form
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div>
        <label className="text-sm font-medium">Title</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Assigned team</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.assignedTeam}
          onChange={(e) =>
            setForm((f) => ({ ...f, assignedTeam: e.target.value }))
          }
          placeholder="e.g., Maintenance"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Start date</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.startDate}
          onChange={(e) =>
            setForm((f) => ({ ...f, startDate: e.target.value }))
          }
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">End date</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.endDate}
          onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Priority</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2 capitalize"
          value={form.priority}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              priority: e.target.value as OperationPlan["priority"],
            }))
          }
        >
          {PRIORITY_OPTIONS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2 capitalize"
          value={form.status}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              status: e.target.value as OperationPlan["status"],
            }))
          }
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="text-sm font-medium">Description</label>
        <textarea
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          rows={3}
          value={form.description}
          onChange={(e) =>
            setForm((f) => ({ ...f, description: e.target.value }))
          }
        />
      </div>

      <div>
        <label className="text-sm font-medium">Budget</label>
        <input
          type="number"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.budget}
          onChange={(e) =>
            setForm((f) => ({ ...f, budget: Number(e.target.value) }))
          }
          min={0}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Progress %</label>
        <input
          type="number"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.progress}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              progress: Math.min(100, Math.max(0, Number(e.target.value))),
            }))
          }
          min={0}
          max={100}
        />
      </div>

      <div className="sm:col-span-2 mt-2">
        <Button type="submit" className="w-full sm:w-auto">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
