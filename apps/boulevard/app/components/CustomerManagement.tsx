"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import { Search, Eye, Mail } from "lucide-react";

/** ================== Types ================== */
export type Segment = "VIP" | "Regular" | "New";
interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  segment: Segment;
  lastInteraction: string; // YYYY-MM-DD
  totalSpent: number;
  loyaltyPoints: number;
}

/** ================== Utils ================== */
function segmentPillCls(seg: Segment) {
  switch (seg) {
    case "VIP":
      return "bg-violet-500/10 text-violet-400 border-violet-500/20";
    case "Regular":
      return "bg-sky-500/10 text-sky-400 border-sky-500/20";
    case "New":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  }
}

function currency(n: number) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  } catch {
    return `$${n.toLocaleString()}`;
  }
}

/** ================== Component ================== */
export default function CustomerManagement() {
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, name: "Alice Johnson", email: "alice@example.com", phone: "+1234567890", segment: "VIP", lastInteraction: "2024-01-15", totalSpent: 5420, loyaltyPoints: 1250 },
    { id: 2, name: "Bob Smith", email: "bob@example.com", phone: "+1234567891", segment: "Regular", lastInteraction: "2024-01-12", totalSpent: 2100, loyaltyPoints: 420 },
    { id: 3, name: "Carol Davis", email: "carol@example.com", phone: "+1234567892", segment: "New", lastInteraction: "2024-01-10", totalSpent: 150, loyaltyPoints: 30 },
  ]);

  const [activeTab, setActiveTab] = useState<"customers" | "segments" | "loyalty">("customers");

  // Toolbar filters
  const [query, setQuery] = useState("");
  const [segmentFilter, setSegmentFilter] = useState<Segment | "all">("all");

  // Modals
  const [openView, setOpenView] = useState<Customer | null>(null);
  const [openContact, setOpenContact] = useState<Customer | null>(null);
  const [contactMsg, setContactMsg] = useState({ subject: "", message: "" });

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const txt = `${c.name} ${c.email} ${c.phone}`.toLowerCase();
      const okTxt = !query || txt.includes(query.toLowerCase());
      const okSeg = segmentFilter === "all" || c.segment === segmentFilter;
      return okTxt && okSeg;
    });
  }, [customers, query, segmentFilter]);

  const vipCount = customers.filter((c) => c.segment === "VIP").length;
  const regularCount = customers.filter((c) => c.segment === "Regular").length;
  const newCount = customers.filter((c) => c.segment === "New").length;
  const totalRevenue = customers.reduce((s, c) => s + c.totalSpent, 0);
  const totalPoints = customers.reduce((s, c) => s + c.loyaltyPoints, 0);

  function openContactModal(c: Customer) {
    setOpenContact(c);
    setContactMsg({ subject: `Hello ${c.name}`, message: "" });
  }
  function sendContact() {
    toast.success("(Demo) Message queued to be sent");
    setOpenContact(null);
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="border-b pb-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Customer Management</h2>
            <p className="text-sm text-muted-foreground">Comprehensive customer relationship management and engagement platform</p>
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
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value as any)}
            >
              <option value="all">All segments</option>
              <option value="VIP">VIP</option>
              <option value="Regular">Regular</option>
              <option value="New">New</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(["customers", "segments", "loyalty"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 rounded-lg capitalize border ${
                activeTab === tab ? "bg-background ring-2 ring-primary/20" : "bg-transparent hover:bg-muted/50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Customers" value={customers.length} />
        <StatCard label="VIP" value={vipCount} tone="violet" />
        <StatCard label="Regular" value={regularCount} tone="sky" />
        <StatCard label="Revenue" value={currency(totalRevenue)} tone="emerald" />
      </div>

      {activeTab === "customers" && (
        <div className="rounded-2xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr className="border-b">
                  <Th>Customer</Th>
                  <Th>Contact</Th>
                  <Th>Segment</Th>
                  <Th>Total Spent</Th>
                  <Th>Loyalty Points</Th>
                  <Th>Last Interaction</Th>
                  <Th>Actions</Th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => (
                  <tr key={customer.id} className="border-b hover:bg-muted/30">
                    <Td className="font-medium">{customer.name}</Td>
                    <Td>
                      <div className="space-y-0.5">
                        <div>{customer.email}</div>
                        <div className="text-muted-foreground">{customer.phone}</div>
                      </div>
                    </Td>
                    <Td>
                      <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${segmentPillCls(customer.segment)}`}>
                        {customer.segment}
                      </span>
                    </Td>
                    <Td>{currency(customer.totalSpent)}</Td>
                    <Td>{customer.loyaltyPoints}</Td>
                    <Td>{customer.lastInteraction}</Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="secondary" className="h-7 px-2" onClick={() => setOpenView(customer)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" className="h-7 px-2" onClick={() => openContactModal(customer)}>
                          <Mail className="h-4 w-4" />
                        </Button>
                      </div>
                    </Td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <Td colSpan={7} className="text-center py-10 text-muted-foreground">No customers match your filters.</Td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "segments" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SegmentCard title="VIP Customers" count={vipCount} tone="violet" hint="High-value customers" />
          <SegmentCard title="Regular Customers" count={regularCount} tone="sky" hint="Returning customers" />
          <SegmentCard title="New Customers" count={newCount} tone="emerald" hint="First-time customers" />
        </div>
      )}

      {activeTab === "loyalty" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
            <h3 className="text-base font-semibold mb-3">Top Loyalty Members</h3>
            <div className="space-y-2">
              {[...customers]
                .sort((a, b) => b.loyaltyPoints - a.loyaltyPoints)
                .map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-lg border bg-background/40 px-3 py-2">
                    <span className="font-medium truncate">{c.name}</span>
                    <span className="text-sky-400">{c.loyaltyPoints} pts</span>
                  </div>
                ))}
            </div>
          </article>

          <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
            <h3 className="text-base font-semibold mb-3">Loyalty Stats</h3>
            <div className="space-y-2 text-sm">
              <InsightRow label="Total Points Awarded" value={totalPoints} />
              <InsightRow label="Average Points / Customer" value={Math.round(totalPoints / customers.length)} />
              <InsightRow label="Total Revenue" value={currency(totalRevenue)} />
            </div>
          </article>
        </div>
      )}

      {/* View Modal */}
      <Modal
        open={!!openView}
        onClose={() => setOpenView(null)}
        title="Customer Details"
        description={openView?.name}
        size="md"
        footer={<Button onClick={() => setOpenView(null)}>Close</Button>}
      >
        {openView && (
          <div className="space-y-2 text-sm">
            <InsightRow label="Email" value={openView.email} />
            <InsightRow label="Phone" value={openView.phone} />
            <InsightRow label="Segment" value={openView.segment} />
            <InsightRow label="Total Spent" value={currency(openView.totalSpent)} />
            <InsightRow label="Loyalty Points" value={openView.loyaltyPoints} />
            <InsightRow label="Last Interaction" value={openView.lastInteraction} />
          </div>
        )}
      </Modal>

      {/* Contact Modal */}
      <Modal
        open={!!openContact}
        onClose={() => setOpenContact(null)}
        title="Contact Customer"
        description={openContact?.email}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenContact(null)}>Cancel</Button>
            <Button onClick={sendContact}>Send</Button>
          </>
        }
      >
        <form
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            sendContact();
          }}
        >
          <div className="sm:col-span-2">
            <label className="text-sm font-medium">Subject</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={contactMsg.subject}
              onChange={(e) => setContactMsg((m) => ({ ...m, subject: e.target.value }))}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium">Message</label>
            <textarea
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              rows={6}
              value={contactMsg.message}
              onChange={(e) => setContactMsg((m) => ({ ...m, message: e.target.value }))}
              required
            />
          </div>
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
    <td colSpan={colSpan} className={`p-3 align-top ${className}`}> 
      {children}
    </td>
  );
}

function StatCard({ label, value, tone }: { label: string; value: React.ReactNode; tone?: "violet" | "sky" | "emerald" }) {
  const toneMap: Record<string, string> = {
    violet: "text-violet-400 bg-violet-500/20",
    sky: "text-sky-400 bg-sky-500/20",
    emerald: "text-emerald-400 bg-emerald-500/20",
  };
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className={`mt-1 text-3xl font-semibold tracking-tight ${tone ? toneMap[tone].split(" ")[0] : ""}`}>{value}</div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div className={`h-1.5 rounded-full ${tone ? toneMap[tone].split(" ")[1] : "bg-primary/30"}`} style={{ width: "72%" }} />
      </div>
    </article>
  );
}

function SegmentCard({ title, count, tone, hint }: { title: string; count: number; tone: "violet" | "sky" | "emerald"; hint: string }) {
  const toneMap: Record<string, string> = {
    violet: "text-violet-400 bg-violet-500/20",
    sky: "text-sky-400 bg-sky-500/20",
    emerald: "text-emerald-400 bg-emerald-500/20",
  };
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <h3 className="font-medium text-muted-foreground">{title}</h3>
      <div className={`mt-1 text-3xl font-semibold tracking-tight ${toneMap[tone].split(" ")[0]}`}>{count}</div>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div className={`h-1.5 rounded-full ${toneMap[tone].split(" ")[1]}`} style={{ width: `${Math.min(100, count)}%` }} />
      </div>
    </article>
  );
}

function InsightRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-background/40 px-3 py-2">
      <span>{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
