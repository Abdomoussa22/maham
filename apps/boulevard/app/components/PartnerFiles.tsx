"use client";

import * as React from "react";
import { useState, useMemo } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  FileSpreadsheet,
  Mail,
  Phone,
  Building2,
  FolderOpen,
} from "lucide-react";

type Status = "active" | "pending" | "suspended" | "terminated";

interface PartnerFile {
  id: number;
  partnerName: string;
  businessType: string;
  contactPerson: string;
  email: string;
  phone: string;
  status: Status;
  joinDate: string;
  documentCount: number;
}

export default function PartnerFiles() {
  const [partners, setPartners] = useState<PartnerFile[]>([
    {
      id: 1,
      partnerName: "Elite Fashion Group",
      businessType: "Retail",
      contactPerson: "Sarah Wilson",
      email: "sarah@elitefashion.com",
      phone: "+1234567890",
      status: "active",
      joinDate: "2023-03-15",
      documentCount: 12,
    },
    {
      id: 2,
      partnerName: "Tech Solutions LLC",
      businessType: "Technology",
      contactPerson: "Mike Chen",
      email: "mike@techsolutions.com",
      phone: "+1234567891",
      status: "active",
      joinDate: "2023-06-01",
      documentCount: 8,
    },
    {
      id: 3,
      partnerName: "Gourmet Delights",
      businessType: "Food & Beverage",
      contactPerson: "Emily Rodriguez",
      email: "emily@gourmet.com",
      phone: "+1234567892",
      status: "pending",
      joinDate: "2024-01-10",
      documentCount: 5,
    },
  ]);

  // Filters / query
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");

  // Modals
  const [openView, setOpenView] = useState<PartnerFile | null>(null);
  const [openEdit, setOpenEdit] = useState<PartnerFile | null>(null);
  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState<PartnerFile | null>(null);

  // Form state (shared)
  const emptyForm: Omit<PartnerFile, "id"> = {
    partnerName: "",
    businessType: "",
    contactPerson: "",
    email: "",
    phone: "",
    status: "pending",
    joinDate: new Date().toISOString().split("T")[0],
    documentCount: 0,
  };
  const [form, setForm] = useState<Omit<PartnerFile, "id">>(emptyForm);

  // Derived KPIs
  const activePartners = partners.filter((p) => p.status === "active").length;
  const pendingPartners = partners.filter((p) => p.status === "pending").length;
  const totalDocuments = partners.reduce((sum, p) => sum + p.documentCount, 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return partners.filter((p) => {
      const matchesText =
        !q ||
        `${p.partnerName} ${p.businessType} ${p.contactPerson} ${p.email} ${p.phone}`
          .toLowerCase()
          .includes(q);
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      return matchesText && matchesStatus;
    });
  }, [partners, query, statusFilter]);

  function badgeClass(status: Status) {
    switch (status) {
      case "active":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "suspended":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "terminated":
        return "bg-red-500/10 text-red-500 border-red-500/20";
    }
  }

  // Actions
  function beginCreate() {
    setForm(emptyForm);
    setOpenCreate(true);
  }
  function beginEdit(p: PartnerFile) {
    const { id, ...rest } = p;
    setForm(rest);
    setOpenEdit(p);
  }

  function saveCreate() {
    if (!form.partnerName) return toast.error("Partner name is required");
    const newItem: PartnerFile = { id: Date.now(), ...form };
    setPartners((prev) => [newItem, ...prev]);
    setOpenCreate(false);
    toast.success("Partner created");
  }

  function saveEdit() {
    if (!openEdit) return;
    if (!form.partnerName) return toast.error("Partner name is required");
    setPartners((prev) =>
      prev.map((p) => (p.id === openEdit.id ? { ...p, ...form } : p))
    );
    setOpenEdit(null);
    toast.success("Partner updated");
  }

  function confirmDelete() {
    if (!openDelete) return;
    setPartners((prev) => prev.filter((p) => p.id !== openDelete.id));
    setOpenDelete(null);
    toast.success("Partner deleted");
  }

  function exportCSV() {
    const rows = [
      [
        "Partner Name",
        "Business Type",
        "Contact Person",
        "Email",
        "Phone",
        "Status",
        "Join Date",
        "Documents",
      ],
      ...filtered.map((p) => [
        p.partnerName,
        p.businessType,
        p.contactPerson,
        p.email,
        p.phone,
        p.status,
        p.joinDate,
        String(p.documentCount),
      ]),
    ];
    const csv = rows.map((r) => r.map(escapeCSV).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `partners_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported CSV");
  }
  function escapeCSV(v: string) {
    if (v == null) return "";
    if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`;
    return v;
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">Partner Files</h2>
          <p className="text-sm text-muted-foreground">
            Manage partner information, documents, and business relationships
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="Search partners…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Status filter */}
          <div className="inline-flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground hidden sm:block" />
            <select
              className="rounded-lg border bg-background px-3 py-2"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  (e.target.value as Status | "all") ?? "all"
                )
              }
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
              <option value="terminated">Terminated</option>
            </select>
          </div>

          <Button
            variant="secondary"
            className="inline-flex items-center gap-2"
            onClick={exportCSV}
          >
            <FileSpreadsheet className="h-4 w-4" />
            Export CSV
          </Button>

          <Button className="whitespace-nowrap inline-flex items-center gap-2" onClick={beginCreate}>
            <Plus className="h-4 w-4" />
            Add Partner
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl border bg-emerald-500/5">
          <h3 className="text-sm font-medium text-emerald-600">Active Partners</h3>
          <div className="mt-1 text-3xl font-bold">{activePartners}</div>
          <p className="text-sm text-emerald-600/80">Currently active</p>
        </div>
        <div className="p-5 rounded-xl border bg-yellow-500/5">
          <h3 className="text-sm font-medium text-yellow-600">Pending Review</h3>
          <div className="mt-1 text-3xl font-bold">{pendingPartners}</div>
          <p className="text-sm text-yellow-600/80">Awaiting approval</p>
        </div>
        <div className="p-5 rounded-xl border bg-blue-500/5">
          <h3 className="text-sm font-medium text-blue-600">Total Documents</h3>
          <div className="mt-1 text-3xl font-bold">{totalDocuments}</div>
          <p className="text-sm text-blue-600/80">Files on record</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="text-left p-3">Partner</th>
              <th className="text-left p-3">Business Type</th>
              <th className="text-left p-3">Contact</th>
              <th className="text-left p-3">Documents</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Joined</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b hover:bg-muted/20">
                <td className="p-3">
                  <div className="font-medium">{p.partnerName}</div>
                  <div className="text-muted-foreground">#{p.id}</div>
                </td>
                <td className="p-3">{p.businessType}</td>
                <td className="p-3">
                  <div className="flex flex-col gap-1">
                    <div className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                      <a
                        href={`mailto:${p.email}`}
                        className="underline-offset-2 hover:underline"
                      >
                        {p.email}
                      </a>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Phone className="h-3.5 w-3.5" />
                      <a href={`tel:${p.phone}`} className="hover:underline">
                        {p.phone}
                      </a>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Building2 className="h-3.5 w-3.5" />
                      <span>{p.contactPerson}</span>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs">
                    <FolderOpen className="h-3.5 w-3.5" />
                    {p.documentCount} files
                  </span>
                </td>
                <td className="p-3">
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${badgeClass(p.status)}`}>
                    {capitalize(p.status)}
                  </span>
                </td>
                <td className="p-3">{p.joinDate}</td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="inline-flex items-center gap-1.5"
                      onClick={() => setOpenView(p)}
                    >
                      <Eye className="h-3.5 w-3.5" /> View
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="inline-flex items-center gap-1.5"
                      onClick={() => beginEdit(p)}
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      className="inline-flex items-center gap-1.5"
                      onClick={() => setOpenDelete(p)}
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center text-muted-foreground py-10">
            No partners match your filters.
          </div>
        )}
      </div>

      {/* Side blocks (actions / recent) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border p-5">
          <h3 className="text-base font-semibold mb-3">Partner Actions</h3>
          <div className="space-y-2">
            <Button className="w-full justify-start" variant="secondary" onClick={beginCreate}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Partner
            </Button>
            <Button className="w-full justify-start" variant="secondary">
              <FolderOpen className="h-4 w-4 mr-2" />
              Upload Documents
            </Button>
            <Button className="w-full justify-start" variant="secondary" onClick={exportCSV}>
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              Generate Partner Report
            </Button>
          </div>
        </div>

        <div className="rounded-xl border p-5">
          <h3 className="text-base font-semibold mb-3">Recent Activities</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center rounded-lg border bg-background/40 p-2">
              <span>New partner application</span>
              <span className="text-muted-foreground">2 days ago</span>
            </div>
            <div className="flex justify-between items-center rounded-lg border bg-background/40 p-2">
              <span>Document update — Elite Fashion</span>
              <span className="text-muted-foreground">1 week ago</span>
            </div>
            <div className="flex justify-between items-center rounded-lg border bg-background/40 p-2">
              <span>Contract renewal — Tech Solutions</span>
              <span className="text-muted-foreground">2 weeks ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* View Modal */}
      <Modal
        open={!!openView}
        onClose={() => setOpenView(null)}
        title={openView?.partnerName ?? "Partner"}
        description="Partner details and contact info"
        size="lg"
        footer={
          <Button variant="secondary" onClick={() => setOpenView(null)}>
            Close
          </Button>
        }
      >
        {openView && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Field label="Business Type" value={openView.businessType} />
            <Field label="Contact Person" value={openView.contactPerson} />
            <Field label="Email" value={openView.email} />
            <Field label="Phone" value={openView.phone} />
            <Field label="Status" value={capitalize(openView.status)} />
            <Field label="Join Date" value={openView.joinDate} />
            <Field label="Documents" value={`${openView.documentCount}`} />
          </div>
        )}
      </Modal>

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add Partner"
        description="Create a new partner profile"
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
        <PartnerForm form={form} setForm={setForm} />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Partner"
        description={openEdit?.partnerName}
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
        <PartnerForm form={form} setForm={setForm} />
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete partner?"
        description={
          openDelete ? `This will permanently delete “${openDelete.partnerName}”.` : undefined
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
        <p className="text-sm text-muted-foreground">You can’t undo this action.</p>
      </Modal>
    </section>
  );
}

/* ------------------ Helpers & Subcomponents ------------------ */

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-lg border bg-background/40 p-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 font-medium truncate">{value || "—"}</div>
    </div>
  );
}

function PartnerForm({
  form,
  setForm,
}: {
  form: Omit<PartnerFile, "id">;
  setForm: React.Dispatch<React.SetStateAction<Omit<PartnerFile, "id">>>;
}) {
  return (
    <form
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <label className="text-sm font-medium">Partner Name</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.partnerName}
          onChange={(e) => setForm((f) => ({ ...f, partnerName: e.target.value }))}
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Business Type</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.businessType}
          onChange={(e) => setForm((f) => ({ ...f, businessType: e.target.value }))}
          placeholder="e.g., Retail, Technology…"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Contact Person</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.contactPerson}
          onChange={(e) => setForm((f) => ({ ...f, contactPerson: e.target.value }))}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Phone</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.status}
          onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Status }))}
        >
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="suspended">Suspended</option>
          <option value="terminated">Terminated</option>
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Join Date</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.joinDate}
          onChange={(e) => setForm((f) => ({ ...f, joinDate: e.target.value }))}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Documents</label>
        <input
          type="number"
          min={0}
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.documentCount}
          onChange={(e) =>
            setForm((f) => ({ ...f, documentCount: Number(e.target.value) }))
          }
        />
      </div>
    </form>
  );
}

function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
