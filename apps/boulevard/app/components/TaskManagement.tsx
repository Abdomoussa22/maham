"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  CalendarDays,
  Timer,
  User2,
  Layers,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

type Priority = "high" | "medium" | "low";
type Status = "pending" | "in-progress" | "completed" | "blocked";
type Category =
  | "maintenance"
  | "security"
  | "cleaning"
  | "events"
  | "administrative";

interface Task {
  id: number;
  title: string;
  description: string;
  assignee: string;
  priority: Priority;
  status: Status;
  category: Category;
  dueDate: string; // YYYY-MM-DD
  estimatedHours: number;
  actualHours?: number;
}

const PRIORITY_OPTIONS: Priority[] = ["high", "medium", "low"];
const STATUS_OPTIONS: Status[] = [
  "pending",
  "in-progress",
  "completed",
  "blocked",
];
const CATEGORY_OPTIONS: Category[] = [
  "administrative",
  "maintenance",
  "security",
  "cleaning",
  "events",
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

export default function TaskManagement() {
  // seed (نفس بياناتك)
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "HVAC System Inspection",
      description: "Monthly inspection of all HVAC systems",
      assignee: "John Smith",
      priority: "high",
      status: "in-progress",
      category: "maintenance",
      dueDate: "2024-01-20",
      estimatedHours: 4,
      actualHours: 2,
    },
    {
      id: 2,
      title: "Security Camera Calibration",
      description: "Adjust and test all security cameras",
      assignee: "Sarah Wilson",
      priority: "medium",
      status: "pending",
      category: "security",
      dueDate: "2024-01-22",
      estimatedHours: 6,
    },
    {
      id: 3,
      title: "Common Area Deep Clean",
      description: "Deep cleaning of all common areas",
      assignee: "Mike Chen",
      priority: "medium",
      status: "completed",
      category: "cleaning",
      dueDate: "2024-01-18",
      estimatedHours: 8,
      actualHours: 7,
    },
    {
      id: 4,
      title: "Event Setup Planning",
      description: "Plan setup for upcoming fashion show",
      assignee: "Emily Rodriguez",
      priority: "high",
      status: "in-progress",
      category: "events",
      dueDate: "2024-01-25",
      estimatedHours: 12,
      actualHours: 5,
    },
  ]);

  // ===== Filters =====
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<"all" | Priority>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | Status>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | Category>("all");

  // ===== Modals =====
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<Task | null>(null);
  const [openDelete, setOpenDelete] = useState<Task | null>(null);

  // ===== Form State =====
  const emptyForm: Omit<Task, "id"> = {
    title: "",
    description: "",
    assignee: "",
    priority: "medium",
    status: "pending",
    category: "administrative",
    dueDate: "",
    estimatedHours: 1,
    actualHours: 0,
  };
  const [form, setForm] = useState<Omit<Task, "id">>(emptyForm);

  // ===== Logic (حافظنا عليه ووسعناه) =====
  function updateTaskStatus(id: number, status: Status) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function beginCreate() {
    setForm(emptyForm);
    setOpenCreate(true);
  }
  function beginEdit(t: Task) {
    const { id, ...rest } = t;
    setForm(rest);
    setOpenEdit(t);
  }

  function addTask() {
    if (!form.title || !form.assignee) {
      toast.error({
        title: "Missing data",
        description: "Title and assignee are required",
      });
      return;
    }
    setTasks((prev) => [
      {
        id: Date.now(),
        ...form,
        description: form.description || `${form.title} task`,
      },
      ...prev,
    ]);
    setOpenCreate(false);
    toast.success("Task added");
  }

  function saveEdit() {
    if (!openEdit) return;
    if (!form.title || !form.assignee) {
      toast.error({
        title: "Missing data",
        description: "Title and assignee are required",
      });
      return;
    }
    setTasks((prev) =>
      prev.map((t) => (t.id === openEdit.id ? { ...t, ...form } : t))
    );
    setOpenEdit(null);
    toast.success("Task updated");
  }

  function confirmDelete() {
    if (!openDelete) return;
    setTasks((prev) => prev.filter((t) => t.id !== openDelete.id));
    setOpenDelete(null);
    toast.success("Task deleted");
  }

  // ===== Derived =====
  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const text = `${t.title} ${t.description} ${t.assignee}`.toLowerCase();
      const okText = !query || text.includes(query.toLowerCase());
      const okPriority =
        priorityFilter === "all" || t.priority === priorityFilter;
      const okStatus = statusFilter === "all" || t.status === statusFilter;
      const okCategory =
        categoryFilter === "all" || t.category === categoryFilter;
      return okText && okPriority && okStatus && okCategory;
    });
  }, [tasks, query, priorityFilter, statusFilter, categoryFilter]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const inProgressTasks = tasks.filter(
    (t) => t.status === "in-progress"
  ).length;
  const overdueTasks = tasks.filter(
    (t) =>
      t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "completed"
  ).length;

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="space-y-4 border-b pb-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">
              Task Management
            </h2>
            <p className="text-sm text-muted-foreground">
              Assign, track, and manage operational tasks across all departments
            </p>
          </div>
          <Button
            onClick={beginCreate}
            className="inline-flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Add Task
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr,160px,180px,200px] gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search title, description or assignee…"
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
          <select
            className="rounded-lg border bg-background px-3 py-2 capitalize"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
          >
            <option value="all">All categories</option>
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard
          icon={<Layers className="h-4 w-4" />}
          title="Total Tasks"
          value={totalTasks}
          tint="bg-blue-500/5 text-blue-600"
        />
        <KpiCard
          icon={<CheckCircle2 className="h-4 w-4" />}
          title="Completed"
          value={completedTasks}
          tint="bg-emerald-500/5 text-emerald-600"
        />
        <KpiCard
          icon={<Timer className="h-4 w-4" />}
          title="In Progress"
          value={inProgressTasks}
          tint="bg-purple-500/5 text-purple-600"
        />
        <KpiCard
          icon={<AlertTriangle className="h-4 w-4" />}
          title="Overdue"
          value={overdueTasks}
          tint="bg-red-500/5 text-red-600"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50 text-sm">
              <th className="text-left p-3">Task</th>
              <th className="text-left p-3">Assignee</th>
              <th className="text-left p-3">Category</th>
              <th className="text-left p-3">Priority</th>
              <th className="text-left p-3">Due Date</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Hours</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((task) => {
              const progressPct =
                task.estimatedHours > 0
                  ? Math.min(
                      100,
                      Math.round(
                        ((task.actualHours ?? 0) / task.estimatedHours) * 100
                      )
                    )
                  : 0;

              return (
                <tr key={task.id} className="border-t hover:bg-muted/30">
                  <td className="p-3 align-top">
                    <div className="font-medium">{task.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {task.description}
                    </div>
                  </td>
                  <td className="p-3 align-top">
                    <span className="inline-flex items-center gap-2 text-sm">
                      <User2 className="h-4 w-4 text-muted-foreground" />
                      {task.assignee}
                    </span>
                  </td>
                  <td className="p-3 align-top">
                    <Badge className={categoryBadge(task.category)}>
                      {task.category}
                    </Badge>
                  </td>
                  <td className="p-3 align-top">
                    <Badge className={priorityBadge(task.priority)}>
                      {task.priority}
                    </Badge>
                  </td>
                  <td className="p-3 align-top">
                    <span className="inline-flex items-center gap-2 text-sm">
                      <CalendarDays className="h-4 w-4 text-muted-foreground" />
                      {formatDate(task.dueDate)}
                    </span>
                  </td>
                  <td className="p-3 align-top">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        updateTaskStatus(task.id, e.target.value as Status)
                      }
                      className={`text-xs rounded-lg border px-2 py-1 capitalize ${statusSelectBg(
                        task.status
                      )}`}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3 align-top w-48">
                    <div className="text-sm">
                      {task.actualHours ?? 0}/{task.estimatedHours} h
                    </div>
                    <div className="mt-1 w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </td>
                  <td className="p-3 align-top">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="inline-flex items-center gap-2"
                        onClick={() => beginEdit(task)}
                      >
                        <Pencil className="h-4 w-4" /> Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="inline-flex items-center gap-2"
                        onClick={() => setOpenDelete(task)}
                      >
                        <Trash2 className="h-4 w-4" /> Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="p-8 text-center text-muted-foreground"
                >
                  No tasks match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add New Task"
        description="Create a new task and assign it to a team member"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button onClick={addTask}>Add Task</Button>
          </>
        }
      >
        <TaskForm
          form={form}
          setForm={setForm}
          onSubmit={addTask}
          submitLabel="Create Task"
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Task"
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
        <TaskForm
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
        title="Delete task?"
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

/* ================= Subcomponents & helpers ================= */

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

function Badge({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

function priorityBadge(p: Priority) {
  return p === "high"
    ? "bg-red-500/10 text-red-600 border-red-500/20"
    : p === "medium"
      ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
      : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
}
function statusSelectBg(s: Status) {
  return s === "in-progress"
    ? "bg-purple-500/10 border-purple-500/20"
    : s === "pending"
      ? "bg-muted border-border"
      : s === "completed"
        ? "bg-emerald-500/10 border-emerald-500/20"
        : "bg-red-500/10 border-red-500/20";
}
function categoryBadge(c: Category) {
  switch (c) {
    case "maintenance":
      return "bg-orange-500/10 text-orange-600 border-orange-500/20";
    case "security":
      return "bg-purple-500/10 text-purple-600 border-purple-500/20";
    case "cleaning":
      return "bg-cyan-500/10 text-cyan-600 border-cyan-500/20";
    case "events":
      return "bg-pink-500/10 text-pink-600 border-pink-500/20";
    default:
      return "bg-indigo-500/10 text-indigo-600 border-indigo-500/20";
  }
}

function TaskForm({
  form,
  setForm,
  onSubmit,
  submitLabel,
}: {
  form: Omit<Task, "id">;
  setForm: React.Dispatch<React.SetStateAction<Omit<Task, "id">>>;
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
        <label className="text-sm font-medium">Assignee</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.assignee}
          onChange={(e) => setForm((f) => ({ ...f, assignee: e.target.value }))}
          required
        />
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
          placeholder="Describe the task…"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Priority</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2 capitalize"
          value={form.priority}
          onChange={(e) =>
            setForm((f) => ({ ...f, priority: e.target.value as Priority }))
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
        <label className="text-sm font-medium">Category</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2 capitalize"
          value={form.category}
          onChange={(e) =>
            setForm((f) => ({ ...f, category: e.target.value as Category }))
          }
        >
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Due date</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.dueDate}
          onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Estimated hours</label>
        <input
          type="number"
          min={0}
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.estimatedHours}
          onChange={(e) =>
            setForm((f) => ({ ...f, estimatedHours: Number(e.target.value) }))
          }
        />
      </div>

      <div>
        <label className="text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2 capitalize"
          value={form.status}
          onChange={(e) =>
            setForm((f) => ({ ...f, status: e.target.value as Status }))
          }
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Actual hours (optional)</label>
        <input
          type="number"
          min={0}
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.actualHours ?? 0}
          onChange={(e) =>
            setForm((f) => ({ ...f, actualHours: Number(e.target.value) }))
          }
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
