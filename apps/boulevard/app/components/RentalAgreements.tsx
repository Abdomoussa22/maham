"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  Plus,
  Search,
  Calendar as CalIcon,
  DollarSign,
  FileText,
  Eye,
  Pencil,
  XCircle,
  Download,
} from "lucide-react";

interface RentalAgreement {
  id: number;
  shopName: string;
  tenantName: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  monthlyRent: number;
  status: "active" | "expired" | "pending" | "terminated";
  contractType: string;
}

function formatRange(a: string, b: string) {
  return `${a} → ${b}`;
}
function statusPill(s: RentalAgreement["status"]) {
  switch (s) {
    case "active":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case "pending":
      return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    case "expired":
      return "bg-rose-500/10 text-rose-400 border-rose-500/20";
    case "terminated":
      return "bg-muted text-muted-foreground border-border";
  }
}
function daysUntil(dateISO: string) {
  const now = new Date();
  const d = new Date(dateISO + "T00:00:00");
  return Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}
function exportCSV(rows: RentalAgreement[], filename = "agreements.csv") {
  if (!rows.length) return toast.error("No data to export");
  const header = [
    "id",
    "shopName",
    "tenantName",
    "startDate",
    "endDate",
    "monthlyRent",
    "status",
    "contractType",
  ];
  const body = rows
    .map((r) =>
      [
        r.id,
        r.shopName,
        r.tenantName,
        r.startDate,
        r.endDate,
        r.monthlyRent,
        r.status,
        r.contractType,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");
  const blob = new Blob([[header.join(","), body].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast.success("CSV exported");
}

export default function RentalAgreements() {
  const [agreements, setAgreements] = useState<RentalAgreement[]>([
    {
      id: 1,
      shopName: "Boutique Fashion",
      tenantName: "Sarah Johnson",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      monthlyRent: 2500,
      status: "active",
      contractType: "Annual",
    },
    {
      id: 2,
      shopName: "Tech Store",
      tenantName: "Mike Chen",
      startDate: "2023-06-01",
      endDate: "2024-05-31",
      monthlyRent: 3200,
      status: "pending",
      contractType: "Annual",
    },
    {
      id: 3,
      shopName: "Coffee Corner",
      tenantName: "Emily Rodriguez",
      startDate: "2023-03-01",
      endDate: "2023-12-31",
      monthlyRent: 1800,
      status: "expired",
      contractType: "Seasonal",
    },
  ]);

  // Toolbar state
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | RentalAgreement["status"]
  >("all");
  const [expiryFilter, setExpiryFilter] = useState<"all" | "30" | "90">("all");

  // Modals
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<RentalAgreement | null>(null);
  const [openView, setOpenView] = useState<RentalAgreement | null>(null);
  const [openTerminate, setOpenTerminate] = useState<RentalAgreement | null>(
    null
  );

  // Form state (create/edit)
  const [form, setForm] = useState<Partial<RentalAgreement>>({
    shopName: "",
    tenantName: "",
    startDate: "",
    endDate: "",
    monthlyRent: 0,
    status: "pending",
    contractType: "Annual",
  });

  /* Derived KPIs */
  const activeAgreements = agreements.filter(
    (a) => a.status === "active"
  ).length;
  const pendingAgreements = agreements.filter(
    (a) => a.status === "pending"
  ).length;
  const totalRevenue = agreements
    .filter((a) => a.status === "active")
    .reduce((sum, a) => sum + a.monthlyRent, 0);

  /* Filtering */
  const filtered = useMemo(() => {
    return agreements
      .filter((a) => {
        const text = `${a.shopName} ${a.tenantName}`.toLowerCase();
        const okText = !query || text.includes(query.toLowerCase());
        const okStatus = statusFilter === "all" || a.status === statusFilter;
        const okExpiry = (() => {
          if (expiryFilter === "all") return true;
          const days = daysUntil(a.endDate);
          return days <= Number(expiryFilter);
        })();
        return okText && okStatus && okExpiry;
      })
      .sort((x, y) => x.endDate.localeCompare(y.endDate));
  }, [agreements, query, statusFilter, expiryFilter]);

  /* Handlers */
  function openCreateModal() {
    setForm({
      shopName: "",
      tenantName: "",
      startDate: "",
      endDate: "",
      monthlyRent: 0,
      status: "pending",
      contractType: "Annual",
    });
    setOpenCreate(true);
  }
  function saveCreate() {
    if (!form.shopName || !form.tenantName || !form.startDate || !form.endDate)
      return toast.error({
        title: "Missing info",
        description: "Please fill shop, tenant, start and end dates.",
      });
    if (form.startDate! > form.endDate!)
      return toast.error({
        title: "Invalid dates",
        description: "Start date must be before end date.",
      });
    const item: RentalAgreement = {
      id: Date.now(),
      shopName: String(form.shopName),
      tenantName: String(form.tenantName),
      startDate: String(form.startDate),
      endDate: String(form.endDate),
      monthlyRent: Number(form.monthlyRent || 0),
      status: (form.status as RentalAgreement["status"]) || "pending",
      contractType: String(form.contractType || "Annual"),
    };
    setAgreements((a) => [item, ...a]);
    setOpenCreate(false);
    toast.success("Agreement created");
  }
  function beginEdit(a: RentalAgreement) {
    setOpenEdit(a);
    setForm({ ...a });
  }
  function saveEdit() {
    if (!openEdit) return;
    if (!form.shopName || !form.tenantName || !form.startDate || !form.endDate)
      return toast.error({
        title: "Missing info",
        description: "Fill all required fields.",
      });
    if (form.startDate! > form.endDate!)
      return toast.error({
        title: "Invalid dates",
        description: "Start date must be before end date.",
      });
    setAgreements((list) =>
      list.map((x) => (x.id === openEdit.id ? { ...(x as any), ...form } : x))
    );
    setOpenEdit(null);
    toast.success("Agreement updated");
  }
  function confirmTerminate() {
    if (!openTerminate) return;
    setAgreements((list) =>
      list.map((x) =>
        x.id === openTerminate.id ? { ...x, status: "terminated" } : x
      )
    );
    setOpenTerminate(null);
    toast.success("Agreement terminated");
  }

  const upcomingExpirations = useMemo(
    () =>
      agreements
        .filter((a) => daysUntil(a.endDate) <= 90)
        .sort((a, b) => a.endDate.localeCompare(b.endDate)),
    [agreements]
  );

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header / Toolbar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">
            Rental Agreements
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage rental contracts and lease agreements for boulevard shops
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search shop or tenant…"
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
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="expired">Expired</option>
            <option value="terminated">Terminated</option>
          </select>
          <select
            className="rounded-lg border bg-background px-3 py-2"
            value={expiryFilter}
            onChange={(e) => setExpiryFilter(e.target.value as any)}
          >
            <option value="all">All expiries</option>
            <option value="30">Expires ≤ 30d</option>
            <option value="90">Expires ≤ 90d</option>
          </select>
          <Button
            variant="secondary"
            className="inline-flex items-center gap-2"
            onClick={() => exportCSV(filtered)}
          >
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button
            className="inline-flex items-center gap-2"
            onClick={openCreateModal}
          >
            <Plus className="h-4 w-4" /> Create
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <KpiCard
          icon={<CalIcon className="h-4 w-4" />}
          label="Active Agreements"
          value={activeAgreements}
          tone="emerald"
        />
        <KpiCard
          icon={<FileText className="h-4 w-4" />}
          label="Pending Renewal"
          value={pendingAgreements}
          tone="amber"
        />
        <KpiCard
          icon={<DollarSign className="h-4 w-4" />}
          label="Monthly Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          tone="sky"
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <Th>Shop</Th>
                <Th>Tenant</Th>
                <Th>Period</Th>
                <Th>Monthly Rent</Th>
                <Th>Type</Th>
                <Th>Status</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b hover:bg-muted/30">
                  <Td className="font-medium">{a.shopName}</Td>
                  <Td>{a.tenantName}</Td>
                  <Td>{formatRange(a.startDate, a.endDate)}</Td>
                  <Td>${a.monthlyRent.toLocaleString()}</Td>
                  <Td>{a.contractType}</Td>
                  <Td>
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${statusPill(a.status)}`}
                    >
                      {a.status}
                    </span>
                  </Td>
                  <Td>
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 px-2"
                        onClick={() => setOpenView(a)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 px-2"
                        onClick={() => beginEdit(a)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="h-8 px-2"
                        onClick={() => setOpenTerminate(a)}
                      >
                        <XCircle className="h-4 w-4" />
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
                    No agreements match your filters.
                  </Td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Secondary panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">Contract Actions</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            <Button variant="secondary" className="justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button
              variant="secondary"
              className="justify-start"
              onClick={openCreateModal}
            >
              <Plus className="h-4 w-4 mr-2" />
              New Agreement
            </Button>
            <Button
              variant="secondary"
              className="justify-start"
              onClick={() => exportCSV(agreements)}
            >
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>
        </article>
        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">
            Upcoming Expirations (≤ 90d)
          </h3>
          <div className="space-y-2">
            {upcomingExpirations.length ? (
              upcomingExpirations.map((a) => (
                <div
                  key={a.id}
                  className="rounded-lg border bg-background/40 p-3 flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium">{a.shopName}</div>
                    <div className="text-sm text-muted-foreground">
                      Ends {a.endDate} • {Math.max(0, daysUntil(a.endDate))}{" "}
                      days
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => beginEdit(a)}
                  >
                    Renew
                  </Button>
                </div>
              ))
            ) : (
              <div className="rounded-lg border bg-background/40 p-6 text-center text-muted-foreground">
                No expirations soon.
              </div>
            )}
          </div>
        </article>
      </div>

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Create Agreement"
        description="Add a new rental agreement"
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
        <AgreementForm form={form} setForm={setForm} onSubmit={saveCreate} />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Agreement"
        description={openEdit?.shopName}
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
        <AgreementForm form={form} setForm={setForm} onSubmit={saveEdit} />
      </Modal>

      {/* View Modal */}
      <Modal
        open={!!openView}
        onClose={() => setOpenView(null)}
        title="Agreement Details"
        description={openView?.shopName}
        size="md"
        footer={<Button onClick={() => setOpenView(null)}>Close</Button>}
      >
        {openView && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Detail label="Tenant" value={openView.tenantName} />
            <Detail label="Type" value={openView.contractType} />
            <Detail
              label="Period"
              value={formatRange(openView.startDate, openView.endDate)}
            />
            <Detail
              label="Monthly Rent"
              value={`$${openView.monthlyRent.toLocaleString()}`}
            />
            <Detail label="Status" value={openView.status} />
          </div>
        )}
      </Modal>

      {/* Terminate Modal */}
      <Modal
        open={!!openTerminate}
        onClose={() => setOpenTerminate(null)}
        title="Terminate agreement?"
        description={
          openTerminate
            ? `This will mark the agreement for “${openTerminate.shopName}” as terminated.`
            : undefined
        }
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenTerminate(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmTerminate}>
              Terminate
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

/* ===== Reusable bits ===== */
function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <th
      className={`text-left p-3 font-medium text-muted-foreground ${className}`}
    >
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
    <td className={`p-3 align-top ${className}`} colSpan={colSpan}>
      {children}
    </td>
  );
}
function KpiCard({
  label,
  value,
  icon,
  tone,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  tone: "emerald" | "amber" | "sky";
}) {
  const toneMap: Record<string, string> = {
    emerald: "text-emerald-400 bg-emerald-500/20",
    amber: "text-amber-400 bg-amber-500/20",
    sky: "text-sky-400 bg-sky-500/20",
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
          style={{ width: "64%" }}
        />
      </div>
    </article>
  );
}
function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg border bg-background/40 px-3 py-2 flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
function AgreementForm({
  form,
  setForm,
  onSubmit,
}: {
  form: Partial<RentalAgreement>;
  setForm: React.Dispatch<React.SetStateAction<Partial<RentalAgreement>>>;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
    >
      <div>
        <label className="text-sm font-medium">Shop name</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.shopName ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, shopName: e.target.value }))}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Tenant name</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.tenantName ?? ""}
          onChange={(e) =>
            setForm((f) => ({ ...f, tenantName: e.target.value }))
          }
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Start date</label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.startDate ?? ""}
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
          value={form.endDate ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Monthly rent</label>
        <input
          type="number"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={Number(form.monthlyRent ?? 0)}
          onChange={(e) =>
            setForm((f) => ({ ...f, monthlyRent: Number(e.target.value) }))
          }
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium">Contract type</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.contractType ?? "Annual"}
          onChange={(e) =>
            setForm((f) => ({ ...f, contractType: e.target.value }))
          }
        />
      </div>
      <div>
        <label className="text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={(form.status as any) ?? "pending"}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              status: e.target.value as RentalAgreement["status"],
            }))
          }
        >
          <option value="active">active</option>
          <option value="pending">pending</option>
          <option value="expired">expired</option>
          <option value="terminated">terminated</option>
        </select>
      </div>
      <div className="sm:col-span-2 mt-2">
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
