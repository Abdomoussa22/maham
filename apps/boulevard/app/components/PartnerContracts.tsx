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
  CalendarRange,
  DollarSign,
  FileText,
} from "lucide-react";

type Status = "active" | "pending" | "expired" | "terminated";
type ContractType = "Partnership" | "Service Agreement" | "Franchise" | "Distribution";

interface PartnerContract {
  id: number;
  contractNumber: string;
  partnerName: string;
  contractType: ContractType;
  startDate: string;
  endDate: string;
  value: number;
  status: Status;
  renewalDate?: string;
}

export default function PartnerContracts() {
  const [contracts, setContracts] = useState<PartnerContract[]>([
    { id: 1, contractNumber: "PC-2024-001", partnerName: "Elite Fashion Group", contractType: "Partnership", startDate: "2024-01-01", endDate: "2024-12-31", value: 50000, status: "active" },
    { id: 2, contractNumber: "PC-2024-002", partnerName: "Tech Solutions LLC", contractType: "Service Agreement", startDate: "2024-03-01", endDate: "2025-02-28", value: 75000, status: "active" },
    { id: 3, contractNumber: "PC-2023-015", partnerName: "Gourmet Delights", contractType: "Franchise", startDate: "2023-06-01", endDate: "2024-05-31", value: 30000, status: "pending", renewalDate: "2024-04-01" },
  ]);

  // Filters / query
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [typeFilter, setTypeFilter] = useState<ContractType | "all">("all");

  // Modals
  const [openView, setOpenView] = useState<PartnerContract | null>(null);
  const [openEdit, setOpenEdit] = useState<PartnerContract | null>(null);
  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState<PartnerContract | null>(null);

  // Form state (shared)
  const emptyForm: Omit<PartnerContract, "id"> = {
    contractNumber: "",
    partnerName: "",
    contractType: "Partnership",
    startDate: "",
    endDate: "",
    value: 0,
    status: "pending",
    renewalDate: "",
  };
  const [form, setForm] = useState<Omit<PartnerContract, "id">>(emptyForm);

  // KPIs
  const activeContracts = contracts.filter((c) => c.status === "active").length;
  const totalValue = contracts.filter((c) => c.status === "active").reduce((s, c) => s + c.value, 0);
  const pendingRenewals = contracts.filter((c) => c.status === "pending").length;

  // Derived list
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return contracts.filter((c) => {
      const matchesText =
        !q ||
        `${c.contractNumber} ${c.partnerName} ${c.contractType}`.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;
      const matchesType = typeFilter === "all" || c.contractType === typeFilter;
      return matchesText && matchesStatus && matchesType;
    });
  }, [contracts, query, statusFilter, typeFilter]);

  // Badge styles
  function statusBadge(status: Status) {
    switch (status) {
      case "active":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "expired":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      case "terminated":
        return "bg-muted text-muted-foreground border-border";
    }
  }
  function typeBadge(type: ContractType) {
    switch (type) {
      case "Partnership":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Service Agreement":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "Franchise":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "Distribution":
        return "bg-indigo-500/10 text-indigo-500 border-indigo-500/20";
    }
  }

  // Actions
  function beginCreate() {
    setForm(emptyForm);
    setOpenCreate(true);
  }
  function beginEdit(c: PartnerContract) {
    const { id, ...rest } = c;
    setForm(rest);
    setOpenEdit(c);
  }
  function validateForm() {
    if (!form.contractNumber) return "Contract number is required";
    if (!form.partnerName) return "Partner name is required";
    if (!form.startDate || !form.endDate) return "Start and end dates are required";
    if (new Date(form.startDate) > new Date(form.endDate))
      return "Start date must be before end date";
    if (form.value < 0) return "Value must be zero or greater";
    return null;
  }
  function saveCreate() {
    const err = validateForm();
    if (err) return toast.error(err);
    const newItem: PartnerContract = { id: Date.now(), ...form };
    setContracts((prev) => [newItem, ...prev]);
    setOpenCreate(false);
    toast.success("Contract created");
  }
  function saveEdit() {
    if (!openEdit) return;
    const err = validateForm();
    if (err) return toast.error(err);
    setContracts((prev) => prev.map((c) => (c.id === openEdit.id ? { ...c, ...form } : c)));
    setOpenEdit(null);
    toast.success("Contract updated");
  }
  function confirmDelete() {
    if (!openDelete) return;
    setContracts((prev) => prev.filter((c) => c.id !== openDelete.id));
    setOpenDelete(null);
    toast.success("Contract deleted");
  }

  // Export
  function exportCSV() {
    const rows = [
      ["Contract #", "Partner", "Type", "Start", "End", "Value", "Status", "Renewal"],
      ...filtered.map((c) => [
        c.contractNumber,
        c.partnerName,
        c.contractType,
        c.startDate,
        c.endDate,
        String(c.value),
        c.status,
        c.renewalDate ?? "",
      ]),
    ];
    const csv = rows.map((r) => r.map(escapeCSV).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contracts_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported CSV");
  }
  function escapeCSV(v: string) {
    if (v == null) return "";
    if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`;
    return v;
  }
  const fCurrency = (n: number) =>
    new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">Partner Contracts</h2>
          <p className="text-sm text-muted-foreground">
            Manage partner contracts, agreements, and legal documentation
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="Search by #, partner, type…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="inline-flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground hidden sm:block" />
            <select
              className="rounded-lg border bg-background px-3 py-2"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter((e.target.value as Status | "all") ?? "all")
              }
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="expired">Expired</option>
              <option value="terminated">Terminated</option>
            </select>
          </div>

          <select
            className="rounded-lg border bg-background px-3 py-2"
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter((e.target.value as ContractType | "all") ?? "all")
            }
          >
            <option value="all">All types</option>
            <option value="Partnership">Partnership</option>
            <option value="Service Agreement">Service Agreement</option>
            <option value="Franchise">Franchise</option>
            <option value="Distribution">Distribution</option>
          </select>

          <Button variant="secondary" className="inline-flex items-center gap-2" onClick={exportCSV}>
            <FileSpreadsheet className="h-4 w-4" />
            Export CSV
          </Button>

          <Button className="whitespace-nowrap inline-flex items-center gap-2" onClick={beginCreate}>
            <Plus className="h-4 w-4" />
            New Contract
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl border bg-emerald-500/5">
          <div className="flex items-center gap-2 text-emerald-600">
            <CalendarRange className="h-4 w-4" />
            <h3 className="text-sm font-medium">Active Contracts</h3>
          </div>
          <div className="mt-1 text-3xl font-bold">{activeContracts}</div>
          <p className="text-sm text-emerald-600/80">Currently active</p>
        </div>
        <div className="p-5 rounded-xl border bg-blue-500/5">
          <div className="flex items-center gap-2 text-blue-600">
            <DollarSign className="h-4 w-4" />
            <h3 className="text-sm font-medium">Total Value</h3>
          </div>
          <div className="mt-1 text-3xl font-bold">{fCurrency(totalValue)}</div>
          <p className="text-sm text-blue-600/80">Active contracts</p>
        </div>
        <div className="p-5 rounded-xl border bg-yellow-500/5">
          <div className="flex items-center gap-2 text-yellow-600">
            <FileText className="h-4 w-4" />
            <h3 className="text-sm font-medium">Pending Renewals</h3>
          </div>
          <div className="mt-1 text-3xl font-bold">{pendingRenewals}</div>
          <p className="text-sm text-yellow-600/80">Needs attention</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="text-left p-3">Contract #</th>
              <th className="text-left p-3">Partner</th>
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Period</th>
              <th className="text-left p-3">Value</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b hover:bg-muted/20">
                <td className="p-3 font-medium">{c.contractNumber}</td>
                <td className="p-3">{c.partnerName}</td>
                <td className="p-3">
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${typeBadge(c.contractType)}`}>
                    {c.contractType}
                  </span>
                </td>
                <td className="p-3">
                  <div className="text-sm">
                    <div>{c.startDate}</div>
                    <div className="text-muted-foreground">to {c.endDate}</div>
                  </div>
                </td>
                <td className="p-3">{fCurrency(c.value)}</td>
                <td className="p-3">
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${statusBadge(c.status)}`}>
                    {capitalize(c.status)}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="secondary" className="inline-flex items-center gap-1.5" onClick={() => setOpenView(c)}>
                      <Eye className="h-3.5 w-3.5" /> View
                    </Button>
                    <Button size="sm" variant="secondary" className="inline-flex items-center gap-1.5" onClick={() => beginEdit(c)}>
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button size="sm" variant="destructive" className="inline-flex items-center gap-1.5" onClick={() => setOpenDelete(c)}>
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
            No contracts match your filters.
          </div>
        )}
      </div>

      {/* Side blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border p-5">
          <h3 className="text-base font-semibold mb-3">Contract Management</h3>
          <div className="space-y-2">
            <Button className="w-full justify-start" variant="secondary" onClick={beginCreate}>
              <Plus className="h-4 w-4 mr-2" />
              Create New Contract
            </Button>
            <Button className="w-full justify-start" variant="secondary">
              <FileText className="h-4 w-4 mr-2" />
              Generate Contract Report
            </Button>
            <Button className="w-full justify-start" variant="secondary" onClick={exportCSV}>
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              Export Legal Documents (CSV)
            </Button>
          </div>
        </div>

        <div className="rounded-xl border p-5">
          <h3 className="text-base font-semibold mb-3">Contract Types</h3>
          <div className="space-y-3">
            {(["Partnership", "Service Agreement", "Franchise", "Distribution"] as ContractType[]).map(
              (type) => {
                const count = contracts.filter((c) => c.contractType === type).length;
                const percentage = contracts.length ? (count / contracts.length) * 100 : 0;
                return (
                  <div key={type} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{type}</span>
                      <span>{count} contracts</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* View Modal */}
      <Modal
        open={!!openView}
        onClose={() => setOpenView(null)}
        title={openView?.contractNumber ?? "Contract"}
        description={openView?.partnerName}
        size="lg"
        footer={<Button variant="secondary" onClick={() => setOpenView(null)}>Close</Button>}
      >
        {openView && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Field label="Partner" value={openView.partnerName} />
            <Field label="Type" value={openView.contractType} />
            <Field label="Period" value={`${openView.startDate} → ${openView.endDate}`} />
            <Field label="Value" value={fCurrency(openView.value)} />
            <Field label="Status" value={capitalize(openView.status)} />
            <Field label="Renewal Date" value={openView.renewalDate || "—"} />
          </div>
        )}
      </Modal>

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Create Contract"
        description="Add a new partner contract"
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
        <ContractForm form={form} setForm={setForm} />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Contract"
        description={openEdit?.contractNumber}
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
        <ContractForm form={form} setForm={setForm} />
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete contract?"
        description={
          openDelete ? `This will permanently delete “${openDelete.contractNumber}”.` : undefined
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

/* ------------------ Subcomponents ------------------ */

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-lg border bg-background/40 p-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 font-medium break-all">{value || "—"}</div>
    </div>
  );
}

function ContractForm({
  form,
  setForm,
}: {
  form: Omit<PartnerContract, "id">;
  setForm: React.Dispatch<React.SetStateAction<Omit<PartnerContract, "id">>>;
}) {
  return (
    <form
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <label className="text-sm font-medium">Contract #</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.contractNumber}
          onChange={(e) => setForm((f) => ({ ...f, contractNumber: e.target.value }))}
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Partner</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.partnerName}
          onChange={(e) => setForm((f) => ({ ...f, partnerName: e.target.value }))}
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Type</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.contractType}
          onChange={(e) => setForm((f) => ({ ...f, contractType: e.target.value as ContractType }))}
        >
          <option value="Partnership">Partnership</option>
          <option value="Service Agreement">Service Agreement</option>
          <option value="Franchise">Franchise</option>
          <option value="Distribution">Distribution</option>
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Value</label>
        <input
          type="number"
          min={0}
          step={1}
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.value}
          onChange={(e) => setForm((f) => ({ ...f, value: Number(e.target.value) }))}
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Start date</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.startDate}
          onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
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
        <label className="text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.status}
          onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Status }))}
        >
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="expired">Expired</option>
          <option value="terminated">Terminated</option>
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Renewal date (optional)</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.renewalDate || ""}
          onChange={(e) => setForm((f) => ({ ...f, renewalDate: e.target.value }))}
        />
      </div>
    </form>
  );
}

function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
