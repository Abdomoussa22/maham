"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import { Plus, Pencil, Trash2, Search, Download } from "lucide-react";

/** ================== Types ================== */
export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "converted"
  | "lost";
interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  source: string;
  status: LeadStatus;
  score: number; // 0-100
  assignedTo: string;
  createdAt: string; // YYYY-MM-DD
}

/** ================== Utils ================== */
const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  converted: "Converted",
  lost: "Lost",
};

function statusPillCls(s: LeadStatus) {
  switch (s) {
    case "new":
      return "bg-sky-500/10 text-sky-500 border-sky-500/20";
    case "contacted":
      return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    case "qualified":
      return "bg-violet-500/10 text-violet-500 border-violet-500/20";
    case "converted":
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    case "lost":
      return "bg-rose-500/10 text-rose-500 border-rose-500/20";
  }
}

function scoreCls(n: number) {
  if (n >= 80)
    return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  if (n >= 60) return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  return "bg-rose-500/10 text-rose-400 border-rose-500/20";
}

function toCSV(rows: Record<string, any>[]) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(",")]
    .concat(
      rows.map((r) =>
        headers
          .map((h) => {
            const v = r[h] ?? "";
            const s = String(v).replaceAll('"', '""');
            return `"${s}"`;
          })
          .join(",")
      )
    )
    .join("\n");
  return csv + "\n";
}

/** ================== Component ================== */
export default function LeadManagement() {
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: 1,
      name: "John Smith",
      email: "john@example.com",
      phone: "+1234567890",
      source: "Website",
      status: "new",
      score: 85,
      assignedTo: "Sarah",
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      name: "Emma Johnson",
      email: "emma@example.com",
      phone: "+1234567891",
      source: "Referral",
      status: "qualified",
      score: 92,
      assignedTo: "Mike",
      createdAt: "2024-01-14",
    },
    {
      id: 3,
      name: "David Brown",
      email: "david@example.com",
      phone: "+1234567892",
      source: "Social Media",
      status: "contacted",
      score: 78,
      assignedTo: "Sarah",
      createdAt: "2024-01-13",
    },
  ]);

  // Filters
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all");
  const [sourceFilter, setSourceFilter] = useState<string | "all">("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string | "all">("all");

  // Modals
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<Lead | null>(null);
  const [openDelete, setOpenDelete] = useState<Lead | null>(null);

  // Form state (shared: create / edit)
  const [form, setForm] = useState<Partial<Lead>>({
    name: "",
    email: "",
    phone: "",
    source: "",
    status: "new",
    score: 70,
    assignedTo: "Unassigned",
  });

  function resetForm() {
    setForm({
      name: "",
      email: "",
      phone: "",
      source: "",
      status: "new",
      score: 70,
      assignedTo: "Unassigned",
    });
  }

  // Derived
  const sources = useMemo(
    () => Array.from(new Set(leads.map((l) => l.source))).sort(),
    [leads]
  );
  const assignees = useMemo(
    () => Array.from(new Set(leads.map((l) => l.assignedTo))).sort(),
    [leads]
  );

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const txt = `${l.name} ${l.email} ${l.phone}`.toLowerCase();
      const okText = !query || txt.includes(query.toLowerCase());
      const okStatus = statusFilter === "all" || l.status === statusFilter;
      const okSource = sourceFilter === "all" || l.source === sourceFilter;
      const okAssignee =
        assigneeFilter === "all" || l.assignedTo === assigneeFilter;
      return okText && okStatus && okSource && okAssignee;
    });
  }, [leads, query, statusFilter, sourceFilter, assigneeFilter]);

  // Stats
  const stats = useMemo(() => {
    const byStatus: Record<LeadStatus, number> = {
      new: 0,
      contacted: 0,
      qualified: 0,
      converted: 0,
      lost: 0,
    };
    leads.forEach((l) => byStatus[l.status]++);
    return byStatus;
  }, [leads]);

  // Handlers
  function openCreateModal() {
    resetForm();
    setOpenCreate(true);
  }

  function saveCreate() {
    if (!form.name || !form.email) {
      toast.error("Please fill name & email");
      return;
    }
    const newLead: Lead = {
      id: Date.now(),
      name: String(form.name),
      email: String(form.email),
      phone: String(form.phone ?? ""),
      source: String(form.source ?? "Unknown"),
      status: (form.status as LeadStatus) || "new",
      score: Number(form.score ?? Math.floor(Math.random() * 40 + 60)),
      assignedTo: String(form.assignedTo ?? "Unassigned"),
      createdAt: new Date().toISOString().split("T")[0],
    };
    setLeads((ls) => [newLead, ...ls]);
    setOpenCreate(false);
    toast.success("Lead added");
    resetForm();
  }

  function onEdit(l: Lead) {
    setOpenEdit(l);
    setForm({ ...l });
  }

  function saveEdit() {
    if (!openEdit) return;
    if (!form.name || !form.email) {
      toast.error("Please fill name & email");
      return;
    }
    setLeads((ls) =>
      ls.map((x) =>
        x.id === openEdit.id
          ? { ...x, ...form, status: form.status as LeadStatus }
          : x
      )
    );
    setOpenEdit(null);
    toast.success("Lead updated");
  }

  function updateLeadStatus(id: number, status: LeadStatus) {
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, status } : l)));
  }

  function confirmDelete() {
    if (!openDelete) return;
    setLeads((ls) => ls.filter((x) => x.id !== openDelete.id));
    setOpenDelete(null);
    toast.success("Lead deleted");
  }

  function exportCSV() {
    const rows = filtered.map((l) => ({
      id: l.id,
      name: l.name,
      email: l.email,
      phone: l.phone,
      source: l.source,
      status: STATUS_LABEL[l.status],
      score: l.score,
      assignedTo: l.assignedTo,
      createdAt: l.createdAt,
    }));
    const csv = toCSV(rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("CSV exported");
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">
            Lead Management
          </h2>
          <p className="text-sm text-muted-foreground">
            Comprehensive lead management for tracking and nurturing prospects
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search name, email, phone…"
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
            <option value="all">All status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="converted">Converted</option>
            <option value="lost">Lost</option>
          </select>
          <select
            className="rounded-lg border bg-background px-3 py-2"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as any)}
          >
            <option value="all">All sources</option>
            {sources.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            className="rounded-lg border bg-background px-3 py-2"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value as any)}
          >
            <option value="all">All assignees</option>
            {assignees.map((a) => (
              <option key={a} value={a}>
                {a}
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
          <Button
            className="whitespace-nowrap inline-flex items-center gap-2"
            onClick={openCreateModal}
          >
            <Plus className="h-4 w-4" /> Add Lead
          </Button>
        </div>
      </div>

      {/* Stats (like the old layout top row) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <StatCard label="New" value={stats.new} tone="sky" />
        <StatCard label="Contacted" value={stats.contacted} tone="amber" />
        <StatCard label="Qualified" value={stats.qualified} tone="violet" />
        <StatCard label="Converted" value={stats.converted} tone="emerald" />
        <StatCard label="Lost" value={stats.lost} tone="rose" />
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <Th>Name</Th>
                <Th>Contact</Th>
                <Th>Source</Th>
                <Th>Score</Th>
                <Th>Status</Th>
                <Th>Assigned</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.id} className="border-b hover:bg-muted/30">
                  <Td className="font-medium">{lead.name}</Td>
                  <Td>
                    <div className="space-y-0.5">
                      <div>{lead.email}</div>
                      <div className="text-muted-foreground">{lead.phone}</div>
                    </div>
                  </Td>
                  <Td>{lead.source}</Td>
                  <Td>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${scoreCls(lead.score)}`}
                    >
                      {lead.score}
                    </span>
                  </Td>
                  <Td>
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateLeadStatus(lead.id, e.target.value as LeadStatus)
                      }
                      className="rounded-md border bg-background px-2 py-1 text-xs"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="converted">Converted</option>
                      <option value="lost">Lost</option>
                    </select>
                  </Td>
                  <Td>{lead.assignedTo}</Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-7 px-2"
                        onClick={() => onEdit(lead)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2"
                        onClick={() => setOpenDelete(lead)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <Td
                    colSpan={7}
                    className="text-center py-10 text-muted-foreground"
                  >
                    No leads match your filters.
                  </Td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add Lead"
        description="Create a new lead record"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button onClick={saveCreate}>Add Lead</Button>
          </>
        }
      >
        <LeadForm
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
        title="Edit Lead"
        description={openEdit?.name}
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
        <LeadForm
          form={form}
          setForm={setForm}
          onSubmit={saveEdit}
          submitLabel="Save"
          allowStatus
        />
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete lead?"
        description={
          openDelete
            ? `This will permanently delete “${openDelete.name}”.`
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

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "sky" | "amber" | "violet" | "emerald" | "rose";
}) {
  const toneMap: Record<string, string> = {
    sky: "text-sky-400",
    amber: "text-amber-400",
    violet: "text-violet-400",
    emerald: "text-emerald-400",
    rose: "text-rose-400",
  };
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div
        className={`mt-1 text-3xl font-semibold tracking-tight ${toneMap[tone]}`}
      >
        {value}
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div
          className={`h-1.5 rounded-full ${toneMap[tone].replace("text-", "bg-")}`}
          style={{ width: `${Math.min(100, value)}%` }}
        />
      </div>
    </article>
  );
}

function LeadForm({
  form,
  setForm,
  onSubmit,
  submitLabel,
  allowStatus,
}: {
  form: Partial<Lead>;
  setForm: React.Dispatch<React.SetStateAction<Partial<Lead>>>;
  onSubmit: () => void;
  submitLabel: string;
  allowStatus?: boolean;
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
        <label className="text-sm font-medium">Name</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.name ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.email ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Phone</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.phone ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Source</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.source ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
          placeholder="Website / Referral / Social Media"
        />
      </div>
      <div>
        <label className="text-sm font-medium">Assigned to</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.assignedTo ?? ""}
          onChange={(e) =>
            setForm((f) => ({ ...f, assignedTo: e.target.value }))
          }
          placeholder="Unassigned"
        />
      </div>
      <div>
        <label className="text-sm font-medium">Score</label>
        <input
          type="number"
          min={0}
          max={100}
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.score ?? 70}
          onChange={(e) =>
            setForm((f) => ({ ...f, score: Number(e.target.value) }))
          }
        />
      </div>

      {allowStatus && (
        <div>
          <label className="text-sm font-medium">Status</label>
          <select
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
            value={(form.status as LeadStatus) ?? "new"}
            onChange={(e) =>
              setForm((f) => ({ ...f, status: e.target.value as LeadStatus }))
            }
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="converted">Converted</option>
            <option value="lost">Lost</option>
          </select>
        </div>
      )}

      <div className="sm:col-span-2 mt-2">
        <Button type="submit" className="w-full sm:w-auto">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
