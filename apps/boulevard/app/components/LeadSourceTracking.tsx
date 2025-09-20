"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button } from "@maham/ui";
import { Download } from "lucide-react";

/** ================== Types ================== */
interface SourceData {
  source: string;
  leads: number;
  conversions: number;
  cost: number; // total cost for that source (in selected window)
  roi: number; // %
}

/** ================== Helpers ================== */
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
            return `"${s}` + '"';
          })
          .join(",")
      )
    )
    .join("\n");
  return csv + "\n";
}

function roiPill(roi: number) {
  if (roi >= 300)
    return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  if (roi >= 200) return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  return "bg-rose-500/10 text-rose-400 border-rose-500/20";
}

/** ================== Component ================== */
export default function LeadSourceTracking() {
  const [sourceData] = useState<SourceData[]>([
    { source: "Website", leads: 45, conversions: 12, cost: 1200, roi: 280 },
    { source: "Social Media", leads: 38, conversions: 8, cost: 800, roi: 150 },
    { source: "Referrals", leads: 22, conversions: 9, cost: 200, roi: 450 },
    {
      source: "Email Campaign",
      leads: 31,
      conversions: 7,
      cost: 400,
      roi: 175,
    },
    { source: "Google Ads", leads: 56, conversions: 15, cost: 2000, roi: 220 },
  ]);

  const totals = useMemo(() => {
    const totalLeads = sourceData.reduce((s, x) => s + x.leads, 0);
    const totalConversions = sourceData.reduce((s, x) => s + x.conversions, 0);
    const totalCost = sourceData.reduce((s, x) => s + x.cost, 0);
    const convRate = totalLeads > 0 ? (totalConversions / totalLeads) * 100 : 0;
    const cpl = totalLeads > 0 ? totalCost / totalLeads : 0; // cost per lead
    const cpc = totalConversions > 0 ? totalCost / totalConversions : 0; // cost per conversion
    return { totalLeads, totalConversions, totalCost, convRate, cpl, cpc };
  }, [sourceData]);

  const maxLeads = useMemo(
    () => Math.max(...sourceData.map((s) => s.leads)),
    [sourceData]
  );

  function exportCSV() {
    const rows = sourceData.map((x) => ({
      source: x.source,
      leads: x.leads,
      conversions: x.conversions,
      conversionRate: x.leads
        ? ((x.conversions / x.leads) * 100).toFixed(1) + "%"
        : "0%",
      cost: x.cost,
      roi: x.roi + "%",
    }));
    const csv = toCSV(rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lead_sources_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">
            Lead Source Tracking
          </h2>
          <p className="text-sm text-muted-foreground">
            Track and analyze lead sources to optimize marketing strategies
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            className="inline-flex items-center gap-2"
            onClick={exportCSV}
          >
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Leads"
          value={totals.totalLeads.toLocaleString()}
          tone="sky"
        />
        <StatCard
          label="Total Conversions"
          value={totals.totalConversions.toLocaleString()}
          tone="emerald"
        />
        <StatCard
          label="Total Cost"
          value={`$${totals.totalCost.toLocaleString()}`}
          tone="violet"
        />
        <StatCard
          label="Overall Conv. Rate"
          value={`${totals.convRate.toFixed(1)}%`}
          tone="amber"
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <Th>Source</Th>
                <Th>Leads</Th>
                <Th>Conversions</Th>
                <Th>Conv. Rate</Th>
                <Th>Cost</Th>
                <Th>ROI</Th>
                <Th>Performance</Th>
              </tr>
            </thead>
            <tbody>
              {sourceData.map((item) => {
                const conversionRate = item.leads
                  ? (item.conversions / item.leads) * 100
                  : 0;
                const perf =
                  maxLeads > 0 ? Math.round((item.leads / maxLeads) * 100) : 0;
                return (
                  <tr key={item.source} className="border-b hover:bg-muted/30">
                    <Td className="font-medium">{item.source}</Td>
                    <Td>{item.leads}</Td>
                    <Td>{item.conversions}</Td>
                    <Td>{conversionRate.toFixed(1)}%</Td>
                    <Td>${item.cost.toLocaleString()}</Td>
                    <Td>
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${roiPill(item.roi)}`}
                      >
                        {item.roi}%
                      </span>
                    </Td>
                    <Td>
                      <div className="w-28 h-2 rounded-full bg-muted">
                        <div
                          className="h-2 rounded-full bg-primary"
                          style={{ width: `${perf}%` }}
                        />
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">
            Top Performing Sources
          </h3>
          <div className="space-y-2">
            {[...sourceData]
              .sort((a, b) => b.roi - a.roi)
              .slice(0, 3)
              .map((item) => (
                <div
                  key={item.source}
                  className="flex items-center justify-between rounded-lg border bg-background/40 px-3 py-2"
                >
                  <span className="font-medium">{item.source}</span>
                  <span className="text-emerald-400">{item.roi}% ROI</span>
                </div>
              ))}
          </div>
        </article>

        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">Conversion Insights</h3>
          <div className="space-y-2 text-sm">
            <InsightRow
              label="Overall Conversion Rate"
              value={`${totals.convRate.toFixed(1)}%`}
            />
            <InsightRow
              label="Average Cost per Lead"
              value={`$${totals.cpl.toFixed(2)}`}
            />
            <InsightRow
              label="Average Cost per Conversion"
              value={`$${totals.cpc.toFixed(2)}`}
            />
          </div>
        </article>
      </div>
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
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`p-3 align-top ${className}`}>{children}</td>;
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: React.ReactNode;
  tone: "sky" | "emerald" | "violet" | "amber";
}) {
  const toneMap: Record<string, string> = {
    sky: "text-sky-400 bg-sky-500/20",
    emerald: "text-emerald-400 bg-emerald-500/20",
    violet: "text-violet-400 bg-violet-500/20",
    amber: "text-amber-400 bg-amber-500/20",
  };
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div
        className={`mt-1 text-3xl font-semibold tracking-tight ${toneMap[tone].split(" ")[0]}`}
      >
        {value}
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div
          className={`h-1.5 rounded-full ${toneMap[tone].split(" ")[1]}`}
          style={{ width: "72%" }}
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
