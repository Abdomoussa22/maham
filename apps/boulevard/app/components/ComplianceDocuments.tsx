"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  FileText,
  Upload,
  Download,
  Bell,
  Eye,
  Pencil,
  AlertTriangle,
  CheckCircle,
  Clock3,
} from "lucide-react";

/** ================== Types ================== */
interface DocumentRow {
  id: number;
  name: string;
  type: string;
  status: "valid" | "expiring" | "expired";
  expiryDate: string; // YYYY-MM-DD
  lastUpdated: string; // YYYY-MM-DD
  version: string; // e.g., 1.2
}

/** ================== Utils ================== */
function statusPillCls(s: DocumentRow["status"]) {
  switch (s) {
    case "valid":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case "expiring":
      return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    case "expired":
      return "bg-rose-500/10 text-rose-400 border-rose-500/20";
  }
}
function fmt(d: string) {
  try {
    return new Date(d).toLocaleDateString();
  } catch {
    return d;
  }
}
function daysUntil(dateISO: string) {
  const now = new Date();
  const to = new Date(dateISO);
  const diff = Math.ceil((to.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return diff; // can be negative
}
function downloadJSON(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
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
export default function ComplianceDocuments() {
  const [documents, setDocuments] = useState<DocumentRow[]>([
    { id: 1, name: "Business License", type: "License", status: "valid", expiryDate: "2024-12-31", lastUpdated: "2024-01-15", version: "1.2" },
    { id: 2, name: "Safety Certificate", type: "Certificate", status: "expiring", expiryDate: "2024-03-15", lastUpdated: "2024-01-10", version: "2.1" },
    { id: 3, name: "Insurance Policy", type: "Policy", status: "valid", expiryDate: "2024-11-20", lastUpdated: "2024-01-05", version: "1.0" },
    { id: 4, name: "Fire Safety Report", type: "Report", status: "expired", expiryDate: "2024-01-01", lastUpdated: "2023-12-15", version: "1.3" },
  ]);

  // Filters / search
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | DocumentRow["status"]>("all");

  // Modals
  const [openView, setOpenView] = useState<DocumentRow | null>(null);
  const [openEdit, setOpenEdit] = useState<DocumentRow | null>(null);
  const [openUpload, setOpenUpload] = useState(false);
  const [openSchedule, setOpenSchedule] = useState(false);

  // Forms
  const [editForm, setEditForm] = useState<Partial<DocumentRow>>({});
  const [uploadForm, setUploadForm] = useState<Partial<DocumentRow>>({ status: "valid" });
  const [reminderDays, setReminderDays] = useState(30);

  const stats = useMemo(() => {
    const valid = documents.filter((d) => d.status === "valid").length;
    const expiring = documents.filter((d) => d.status === "expiring").length;
    const expired = documents.filter((d) => d.status === "expired").length;
    return { valid, expiring, expired, total: documents.length };
  }, [documents]);

  const filtered = useMemo(() => {
    return documents
      .filter((d) => (statusFilter === "all" ? true : d.status === statusFilter))
      .filter((d) =>
        !query
          ? true
          : `${d.name} ${d.type} ${d.version}`.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [documents, statusFilter, query]);

  function beginEdit(doc: DocumentRow) {
    setOpenEdit(doc);
    setEditForm({ ...doc });
  }
  function saveEdit() {
    if (!openEdit) return;
    setDocuments((docs) =>
      docs.map((d) =>
        d.id === openEdit.id
          ? {
              ...d,
              name: String(editForm.name ?? d.name),
              type: String(editForm.type ?? d.type),
              status: (editForm.status as DocumentRow["status"]) ?? d.status,
              expiryDate: String(editForm.expiryDate ?? d.expiryDate),
              version: String(editForm.version ?? d.version),
              lastUpdated: new Date().toISOString().split("T")[0],
            }
          : d
      )
    );
    setOpenEdit(null);
    toast.success("Document updated");
  }

  function saveUpload() {
    if (!uploadForm.name || !uploadForm.type || !uploadForm.expiryDate || !uploadForm.version) {
      toast.error("Please fill all required fields");
      return;
    }
    const newRow: DocumentRow = {
      id: Date.now(),
      name: String(uploadForm.name),
      type: String(uploadForm.type),
      status: (uploadForm.status as DocumentRow["status"]) ?? "valid",
      expiryDate: String(uploadForm.expiryDate),
      lastUpdated: new Date().toISOString().split("T")[0],
      version: String(uploadForm.version),
    };
    setDocuments((ds) => [newRow, ...ds]);
    setOpenUpload(false);
    setUploadForm({ status: "valid" });
    toast.success("Document uploaded");
  }

  function generateReport() {
    const payload = { stats, documents };
    downloadJSON(`compliance_report_${new Date().toISOString().split("T")[0]}.json`, payload);
    toast.success("Report downloaded");
  }

  function scheduleReminders() {
    toast.success(`Renewal reminders scheduled ${reminderDays} days before expiry (demo)`);
    setOpenSchedule(false);
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">Compliance & Documents</h2>
          <p className="text-sm text-muted-foreground">Manage compliance requirements and document management system</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <FileText className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search documents…"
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
            <option value="valid">Valid</option>
            <option value="expiring">Expiring</option>
            <option value="expired">Expired</option>
          </select>
          <Button variant="secondary" className="inline-flex items-center gap-2" onClick={generateReport}>
            <Download className="h-4 w-4" /> Export Report
          </Button>
          <Button className="inline-flex items-center gap-2" onClick={() => setOpenUpload(true)}>
            <Upload className="h-4 w-4" /> Upload
          </Button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total" value={stats.total} tone="sky" icon={<FileText className="h-4 w-4" />} />
        <StatCard label="Valid" value={stats.valid} tone="emerald" icon={<CheckCircle className="h-4 w-4" />} />
        <StatCard label="Expiring" value={stats.expiring} tone="amber" icon={<Clock3 className="h-4 w-4" />} />
        <StatCard label="Expired" value={stats.expired} tone="rose" icon={<AlertTriangle className="h-4 w-4" />} />
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <Th>Document Name</Th>
                <Th>Type</Th>
                <Th>Status</Th>
                <Th>Expiry</Th>
                <Th>Last Updated</Th>
                <Th>Version</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc) => {
                const d = daysUntil(doc.expiryDate);
                return (
                  <tr key={doc.id} className="border-b hover:bg-muted/30">
                    <Td className="font-medium">{doc.name}</Td>
                    <Td>{doc.type}</Td>
                    <Td>
                      <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${statusPillCls(doc.status)}`}>
                        {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                      </span>
                    </Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <span>{fmt(doc.expiryDate)}</span>
                        <span className="text-xs text-muted-foreground">
                          {d > 0 ? `in ${d}d` : d === 0 ? "today" : `${Math.abs(d)}d ago`}
                        </span>
                      </div>
                    </Td>
                    <Td>{fmt(doc.lastUpdated)}</Td>
                    <Td>v{doc.version}</Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="secondary" className="h-7 px-2" onClick={() => setOpenView(doc)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" className="h-7 px-2" onClick={() => beginEdit(doc)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </div>
                    </Td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <Td colSpan={7} className="text-center py-10 text-muted-foreground">No documents match your filters.</Td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">Recent Updates</h3>
          <div className="space-y-2">
            {[...documents]
              .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
              .slice(0, 4)
              .map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-lg border bg-background/40 px-3 py-2">
                  <span className="font-medium truncate">{doc.name}</span>
                  <span className="text-xs text-muted-foreground">{fmt(doc.lastUpdated)}</span>
                </div>
              ))}
          </div>
        </article>

        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">Compliance Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button variant="secondary" className="justify-start gap-2" onClick={() => setOpenUpload(true)}>
              <Upload className="h-4 w-4" /> Upload New Document
            </Button>
            <Button variant="secondary" className="justify-start gap-2" onClick={generateReport}>
              <Download className="h-4 w-4" /> Generate Report
            </Button>
            <Button variant="secondary" className="justify-start gap-2" onClick={() => setOpenSchedule(true)}>
              <Bell className="h-4 w-4" /> Schedule Reminders
            </Button>
          </div>
        </article>
      </div>

      {/* View Modal */}
      <Modal
        open={!!openView}
        onClose={() => setOpenView(null)}
        title="Document Details"
        description={openView?.name}
        size="md"
        footer={<Button onClick={() => setOpenView(null)}>Close</Button>}
      >
        {openView && (
          <div className="space-y-2 text-sm">
            <InsightRow label="Type" value={openView.type} />
            <InsightRow label="Status" value={openView.status} />
            <InsightRow label="Expiry" value={fmt(openView.expiryDate)} />
            <InsightRow label="Last Updated" value={fmt(openView.lastUpdated)} />
            <InsightRow label="Version" value={`v${openView.version}`} />
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Update Document"
        description={openEdit?.name}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenEdit(null)}>Cancel</Button>
            <Button onClick={saveEdit}>Save changes</Button>
          </>
        }
      >
        <form
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            saveEdit();
          }}
        >
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              defaultValue={openEdit?.name}
              onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Type</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              defaultValue={openEdit?.type}
              onChange={(e) => setEditForm((f) => ({ ...f, type: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Status</label>
            <select
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              defaultValue={openEdit?.status}
              onChange={(e) => setEditForm((f) => ({ ...f, status: e.target.value as any }))}
            >
              <option value="valid">Valid</option>
              <option value="expiring">Expiring</option>
              <option value="expired">Expired</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Expiry date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              defaultValue={openEdit?.expiryDate}
              onChange={(e) => setEditForm((f) => ({ ...f, expiryDate: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Version</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              defaultValue={openEdit?.version}
              onChange={(e) => setEditForm((f) => ({ ...f, version: e.target.value }))}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium">Replace file</label>
            <input type="file" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" />
            <p className="mt-1 text-xs text-muted-foreground">(Demo) File is not uploaded in this mock.</p>
          </div>
        </form>
      </Modal>

      {/* Upload Modal */}
      <Modal
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        title="Upload New Document"
        description="Create a new compliance document"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenUpload(false)}>Cancel</Button>
            <Button onClick={saveUpload}>Upload</Button>
          </>
        }
      >
        <form
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            saveUpload();
          }}
        >
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={uploadForm.name ?? ""}
              onChange={(e) => setUploadForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Type</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={uploadForm.type ?? ""}
              onChange={(e) => setUploadForm((f) => ({ ...f, type: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Expiry date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={uploadForm.expiryDate ?? ""}
              onChange={(e) => setUploadForm((f) => ({ ...f, expiryDate: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Version</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={uploadForm.version ?? ""}
              onChange={(e) => setUploadForm((f) => ({ ...f, version: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Status</label>
            <select
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={uploadForm.status as any}
              onChange={(e) => setUploadForm((f) => ({ ...f, status: e.target.value as any }))}
            >
              <option value="valid">Valid</option>
              <option value="expiring">Expiring</option>
              <option value="expired">Expired</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium">File</label>
            <input type="file" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" />
          </div>
        </form>
      </Modal>

      {/* Schedule reminders */}
      <Modal
        open={openSchedule}
        onClose={() => setOpenSchedule(false)}
        title="Schedule Renewal Reminders"
        description="Configure when to notify before a document expires"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenSchedule(false)}>Cancel</Button>
            <Button onClick={scheduleReminders}>Save</Button>
          </>
        }
      >
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            scheduleReminders();
          }}
        >
          <div>
            <label className="text-sm font-medium">Days before expiry</label>
            <input
              type="number"
              min={1}
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={reminderDays}
              onChange={(e) => setReminderDays(Number(e.target.value))}
            />
          </div>
          <p className="text-xs text-muted-foreground">(Demo) This just shows a toast and doesn't create a real scheduler.</p>
        </form>
      </Modal>
    </section>
  );
}

/** ================== Subcomponents ================== */
function Th({ children }: { children: React.ReactNode }) {
  return <th className="text-left p-3 font-medium text-muted-foreground">{children}</th>;
}
function Td({ children, className = "", colSpan }: { children: React.ReactNode; className?: string; colSpan?: number }) {
  return (
    <td colSpan={colSpan} className={`p-3 align-top ${className}`}>{children}</td>
  );
}

function StatCard({ label, value, tone, icon }: { label: string; value: React.ReactNode; tone: "sky" | "emerald" | "amber" | "rose"; icon: React.ReactNode }) {
  const toneMap: Record<string, string> = {
    sky: "text-sky-400 bg-sky-500/20",
    emerald: "text-emerald-400 bg-emerald-500/20",
    amber: "text-amber-400 bg-amber-500/20",
    rose: "text-rose-400 bg-rose-500/20",
  };
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">{label}</div>
        <span className={`inline-flex items-center justify-center h-7 w-7 rounded-full ${toneMap[tone].split(" ")[1]}`}>{icon}</span>
      </div>
      <div className={`mt-1 text-3xl font-semibold tracking-tight ${toneMap[tone].split(" ")[0]}`}>{value}</div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div className={`h-1.5 rounded-full ${toneMap[tone].split(" ")[1]}`} style={{ width: "64%" }} />
      </div>
    </article>
  );
}

function InsightRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-background/40 px-3 py-2 text-sm">
      <span>{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
