"use client";

import * as React from "react";
import { useState, useMemo } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  MapPin,
  Users,
  Search,
  CalendarClock,
  Activity,
  CheckCircle2,
  CircleDashed,
} from "lucide-react";

// ===== Types =====
interface ShowcaseEvent {
  id: number;
  title: string;
  date: string; // YYYY-MM-DD
  location: string;
  status: "planned" | "active" | "completed";
  visitors: number;
}

const STATUS_OPTIONS: Array<ShowcaseEvent["status"]> = [
  "planned",
  "active",
  "completed",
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

export default function PublicShowcaseManager() {
  // seed (نفس بياناتك)
  const [events, setEvents] = useState<ShowcaseEvent[]>([
    {
      id: 1,
      title: "Summer Fashion Show",
      date: "2024-06-15",
      location: "Central Plaza",
      status: "planned",
      visitors: 0,
    },
    {
      id: 2,
      title: "Tech Innovation Expo",
      date: "2024-05-20",
      location: "North Wing",
      status: "active",
      visitors: 150,
    },
    {
      id: 3,
      title: "Art Gallery Opening",
      date: "2024-04-10",
      location: "East Gallery",
      status: "completed",
      visitors: 320,
    },
  ]);

  // filters
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | ShowcaseEvent["status"]
  >("all");

  // modals
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<ShowcaseEvent | null>(null);
  const [openDelete, setOpenDelete] = useState<ShowcaseEvent | null>(null);

  // form state
  const emptyForm = {
    title: "",
    date: "",
    location: "",
    status: "planned" as ShowcaseEvent["status"],
    visitors: 0,
  };
  const [form, setForm] = useState<Omit<ShowcaseEvent, "id">>(emptyForm);

  function beginCreate() {
    setForm(emptyForm);
    setOpenCreate(true);
  }
  function beginEdit(ev: ShowcaseEvent) {
    const { id, ...rest } = ev;
    setForm(rest);
    setOpenEdit(ev);
  }

  function saveCreate() {
    if (!form.title || !form.date || !form.location) {
      toast.error({
        title: "Missing data",
        description: "Title, date and location are required",
      });
      return;
    }
    const item: ShowcaseEvent = { id: Date.now(), ...form };
    setEvents((prev) => [item, ...prev]);
    setOpenCreate(false);
    toast.success("Event created");
  }
  function saveEdit() {
    if (!openEdit) return;
    if (!form.title || !form.date || !form.location) {
      toast.error({
        title: "Missing data",
        description: "Title, date and location are required",
      });
      return;
    }
    setEvents((prev) =>
      prev.map((e) => (e.id === openEdit.id ? { ...e, ...form } : e))
    );
    setOpenEdit(null);
    toast.success("Event updated");
  }
  function confirmDelete() {
    if (!openDelete) return;
    setEvents((prev) => prev.filter((e) => e.id !== openDelete.id));
    setOpenDelete(null);
    toast.success("Event deleted");
  }

  const filtered = useMemo(() => {
    const list = events.filter((e) => {
      const text = `${e.title} ${e.location}`.toLowerCase();
      const okText = !query || text.includes(query.toLowerCase());
      const okStatus = statusFilter === "all" || e.status === statusFilter;
      return okText && okStatus;
    });
    // ترتيب حسب التاريخ (الأحدث أولًا)
    return [...list].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [events, query, statusFilter]);

  // KPIs
  const total = events.length;
  const planned = events.filter((e) => e.status === "planned").length;
  const active = events.filter((e) => e.status === "active").length;
  const completed = events.filter((e) => e.status === "completed").length;
  const nextUpcoming = [...events]
    .filter((e) => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="space-y-4 border-b pb-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">
              Public Showcase Manager
            </h2>
            <p className="text-sm text-muted-foreground">
              Manage public displays, exhibitions, and showcase events
            </p>
          </div>
          <Button
            onClick={beginCreate}
            className="inline-flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Add Event
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr,220px] gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search title or location…"
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="rounded-lg border bg-background px-3 py-2"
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
          icon={<CalendarClock className="h-4 w-4" />}
          title="Total Events"
          value={total}
          tint="bg-blue-500/5 text-blue-600"
        />
        <KpiCard
          icon={<CircleDashed className="h-4 w-4" />}
          title="Planned"
          value={planned}
          tint="bg-amber-500/5 text-amber-600"
        />
        <KpiCard
          icon={<Activity className="h-4 w-4" />}
          title="Active"
          value={active}
          tint="bg-emerald-500/5 text-emerald-600"
        />
        <KpiCard
          icon={<CheckCircle2 className="h-4 w-4" />}
          title="Completed"
          value={completed}
          tint="bg-indigo-500/5 text-indigo-600"
        />
      </div>

      {/* Next event hint */}
      {nextUpcoming && (
        <div className="rounded-xl border bg-background/40 p-4 text-sm">
          Next upcoming:{" "}
          <span className="font-medium">{nextUpcoming.title}</span> on{" "}
          {formatDate(nextUpcoming.date)} at {nextUpcoming.location}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((ev) => (
          <article
            key={ev.id}
            className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base font-semibold truncate">{ev.title}</h3>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <CalendarDays className="h-4 w-4" /> {formatDate(ev.date)}
                  </span>
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" /> {ev.location}
                  </span>
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" /> {ev.visitors} visitors
                  </span>
                </div>
              </div>
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${
                  ev.status === "active"
                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                    : ev.status === "planned"
                      ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                      : "bg-muted text-muted-foreground border-border"
                }`}
              >
                {ev.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="inline-flex items-center gap-2"
                onClick={() => beginEdit(ev)}
              >
                <Pencil className="h-4 w-4" /> Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                className="inline-flex items-center gap-2"
                onClick={() => setOpenDelete(ev)}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border bg-background/40 p-8 text-center text-muted-foreground">
          No events found.
        </div>
      )}

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add New Event"
        description="Create and schedule a new public showcase event"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button onClick={saveCreate}>Create</Button>
          </>
        }
      >
        <EventForm
          form={form}
          setForm={setForm}
          onSubmit={saveCreate}
          submitLabel="Create"
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Event"
        description={openEdit?.title}
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenEdit(null)}>
              Cancel
            </Button>
            <Button onClick={saveEdit}>Save changes</Button>
          </>
        }
      >
        <EventForm
          form={form}
          setForm={setForm}
          onSubmit={saveEdit}
          submitLabel="Save"
        />
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete event?"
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

/* ------------- Subcomponents ------------- */

function KpiCard({
  icon,
  title,
  value,
  tint,
}: {
  icon: React.ReactNode;
  title: string;
  value: number | string;
  tint: string; // tailwind classes for bg/text tint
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

function EventForm({
  form,
  setForm,
  onSubmit,
  submitLabel,
}: {
  form: Omit<ShowcaseEvent, "id">;
  setForm: React.Dispatch<React.SetStateAction<Omit<ShowcaseEvent, "id">>>;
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
        <label className="text-sm font-medium">Date</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.date}
          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Location</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.location}
          onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2 capitalize"
          value={form.status}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              status: e.target.value as ShowcaseEvent["status"],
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
        <label className="text-sm font-medium">Visitors (optional)</label>
        <input
          type="number"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.visitors}
          onChange={(e) =>
            setForm((f) => ({ ...f, visitors: Number(e.target.value) }))
          }
          min={0}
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
