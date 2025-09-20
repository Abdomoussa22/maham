"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import boulevardApi from "../services/boulevardApi";
import {
  BlvBoulevardSeason,
  BlvBoulevardSeasonZone,
  BlvBoulevardShop,
} from "../types/api";
import { Button, Modal, toast } from "@maham/ui";
import {
  BarChart3,
  CalendarDays,
  CloudDownload,
  FileDown,
  RefreshCw,
} from "lucide-react";

/** ================== Types ================== */
interface AnalyticsData {
  totalSeasons: number;
  totalZones: number;
  totalShops: number;
  activeShops: number;
  totalRevenue: number;
  occupancyRate: number;
}

// === Presets ===
type PresetKey = "7" | "30" | "90" | "custom";
const PRESETS: { key: PresetKey; label: string; days?: number }[] = [
  { key: "7", label: "Last 7 Days", days: 7 },
  { key: "30", label: "Last 30 Days", days: 30 },
  { key: "90", label: "Last 90 Days", days: 90 },
  { key: "custom", label: "Custom…" },
];
function toISODate(d: Date) {
  return d.toISOString().split("T")[0];
}

/** ================== Helpers ================== */
function fmtMoney(n: number) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `$${n.toLocaleString()}`;
  }
}

function csvDownload(filename: string, rows: Record<string, any>[]) {
  if (!rows.length) rows = [{}];
  const headers = Object.keys(rows[0] ?? {});
  const csv =
    [headers.join(",")]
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
      .join("\n") + "\n";

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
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
export default function AnalyticsReports() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalSeasons: 0,
    totalZones: 0,
    totalShops: 0,
    activeShops: 0,
    totalRevenue: 0,
    occupancyRate: 0,
  });

  const [seasons, setSeasons] = useState<BlvBoulevardSeason[]>([]);
  const [zones, setZones] = useState<BlvBoulevardSeasonZone[]>([]);
  const [shops, setShops] = useState<BlvBoulevardShop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // التاريخ الافتراضي: أول الشهر → اليوم
  const todayISO = useMemo(() => toISODate(new Date()), []);
  const firstDayThisMonthISO = useMemo(() => {
    const d = new Date();
    const f = new Date(d.getFullYear(), d.getMonth(), 1);
    return toISODate(f);
  }, []);

  const [dateRange, setDateRange] = useState({
    startDate: firstDayThisMonthISO,
    endDate: todayISO,
  });

  const [preset, setPreset] = useState<PresetKey>("30"); // الافتراضي 30 يوم
  const [openCustomRange, setOpenCustomRange] = useState(false);

  // حدّث المدى لما يتغير preset (ما عدا custom)
  useEffect(() => {
    if (preset === "custom") return;
    const def = PRESETS.find((p) => p.key === preset);
    if (!def?.days) return;
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - def.days + 1);
    setDateRange({ startDate: toISODate(start), endDate: toISODate(end) });
  }, [preset]);

  useEffect(() => {
    loadAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateRange.startDate, dateRange.endDate]);

  async function loadAnalytics() {
    try {
      setLoading(true);
      setError(null);
      const [seasonsResponse, zonesResponse, shopsResponse] = await Promise.all(
        [
          boulevardApi.seasons.getAll(),
          boulevardApi.zones.getAll(),
          boulevardApi.shops.getAll(),
        ]
      );

      const seasonsData =
        (seasonsResponse as any).data ?? seasonsResponse ?? [];
      const zonesData = (zonesResponse as any).data ?? zonesResponse ?? [];
      const shopsData = (shopsResponse as any).data ?? shopsResponse ?? [];

      setSeasons(seasonsData);
      setZones(zonesData);
      setShops(shopsData);

      const activeShops = shopsData.filter(
        (s: BlvBoulevardShop) => s.is_active
      ).length;
      const totalRevenue = shopsData.reduce(
        (sum: number, s: BlvBoulevardShop) => sum + (s.monthly_rent || 0),
        0
      );
      const occupiedShops = shopsData.filter(
        (s: BlvBoulevardShop) => (s.owner_name ?? "").trim().length > 0
      ).length;
      const occupancyRate =
        shopsData.length > 0 ? (occupiedShops / shopsData.length) * 100 : 0;

      setAnalytics({
        totalSeasons: seasonsData.length,
        totalZones: zonesData.length,
        totalShops: shopsData.length,
        activeShops,
        totalRevenue,
        occupancyRate,
      });
    } catch (err: any) {
      console.error(err);
      setError("Failed to load analytics data");
      toast.error({ title: "Load failed", description: err?.message ?? "" });
    } finally {
      setLoading(false);
    }
  }

  async function generateReport(type: "revenue" | "occupancy") {
    try {
      const payload =
        type === "revenue"
          ? {
              range: dateRange,
              totalRevenue: analytics.totalRevenue,
              byShop: shops.map((s) => ({
                id: s.id,
                name: s.shop_name,
                monthly_rent: s.monthly_rent,
                zone_id: s.zone_id,
              })),
            }
          : {
              totalShops: analytics.totalShops,
              occupancyRate: analytics.occupancyRate,
              occupied: shops.filter((s) => (s.owner_name ?? "").trim()).length,
              empty: shops.filter((s) => !(s.owner_name ?? "").trim()).length,
            };

      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${type}_report_${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(`${type} report exported`);
    } catch (err: any) {
      console.error(err);
      toast.error({
        title: `Failed to export ${type}`,
        description: err?.message ?? "",
      });
    }
  }

  function exportCSV() {
    const rows = [
      {
        totalSeasons: analytics.totalSeasons,
        totalZones: analytics.totalZones,
        totalShops: analytics.totalShops,
        activeShops: analytics.activeShops,
        totalRevenue: analytics.totalRevenue,
        occupancyRate: `${analytics.occupancyRate.toFixed(1)}%`,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
      },
    ];
    csvDownload(
      `analytics_${dateRange.startDate}_${dateRange.endDate}.csv`,
      rows
    );
  }

  const inactiveShops = analytics.totalShops - analytics.activeShops;
  const availableZones = zones.filter((z) => z.is_available).length;
  const unavailableZones = analytics.totalZones - availableZones;

  if (loading) {
    return (
      <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5">
        <div className="h-8 w-44 rounded bg-muted animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border bg-background/40 p-5 space-y-4 animate-pulse"
            >
              <div className="h-4 w-1/3 bg-muted rounded" />
              <div className="h-8 w-1/2 bg-muted rounded" />
              <div className="h-3 w-2/3 bg-muted rounded" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-6 shadow-sm">
      {/* ======= Header / Controls ======= */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Analytics & Reports
          </h2>
          <p className="text-sm text-muted-foreground">
            Comprehensive analytics and reporting dashboard for business
            insights
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Badge يعرض المدى الحالي */}
          <div className="inline-flex items-center gap-1 rounded-lg border bg-background px-2 py-1.5 text-sm">
            <CalendarDays className="h-4 w-4" />
            <span>
              {dateRange.startDate} → {dateRange.endDate}
            </span>
          </div>

          {/* Dropdown للفلاتر الجاهزة + Custom */}
          <select
            value={preset}
            onChange={(e) => {
              const v = e.target.value as PresetKey;
              if (v === "custom") {
                setPreset("custom");
                setOpenCustomRange(true);
              } else {
                setPreset(v);
              }
            }}
            className={`rounded-lg border bg-background px-3 py-2 ${preset !== "custom" ? "ring-2 ring-primary/20" : ""}`}
            aria-label="Date Range Preset"
          >
            {PRESETS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>

          <Button
            variant="secondary"
            onClick={() => generateReport("revenue")}
            className="inline-flex items-center gap-2"
          >
            <FileDown className="h-4 w-4" /> Revenue JSON
          </Button>
          <Button
            variant="secondary"
            onClick={() => generateReport("occupancy")}
            className="inline-flex items-center gap-2"
          >
            <FileDown className="h-4 w-4" /> Occupancy JSON
          </Button>
          <Button
            variant="secondary"
            onClick={exportCSV}
            className="inline-flex items-center gap-2"
          >
            <CloudDownload className="h-4 w-4" /> Export CSV
          </Button>
          <Button
            variant="ghost"
            onClick={loadAnalytics}
            className="inline-flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 px-4 py-3">
          {error}
        </div>
      )}

      {/* ======= KPI Row ======= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard
          title="Total Seasons"
          value={analytics.totalSeasons}
          hint="Active seasons in system"
        />
        <StatCard
          title="Total Zones"
          value={analytics.totalZones}
          hint="Available zones"
        />
        <StatCard
          title="Total Shops"
          value={analytics.totalShops}
          hint="Registered shops"
        />
        <StatCard
          title="Active Shops"
          value={analytics.activeShops}
          hint="Currently active"
        />
        <StatCard
          title="Monthly Revenue"
          value={fmtMoney(analytics.totalRevenue)}
          hint="Total monthly income"
        />
        <StatCard
          title="Occupancy Rate"
          value={`${analytics.occupancyRate.toFixed(1)}%`}
          hint="Shops with tenants"
        />
      </div>

      {/* ======= Small analytics ======= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <MiniCard title="Shops by Status">
          <Bar
            label="Active"
            value={analytics.activeShops}
            total={analytics.totalShops}
          />
          <Bar
            label="Inactive"
            value={analytics.totalShops - analytics.activeShops}
            total={analytics.totalShops}
          />
        </MiniCard>

        <MiniCard title="Zones Availability">
          <Bar
            label="Available"
            value={zones.filter((z) => z.is_available).length}
            total={analytics.totalZones}
          />
          <Bar
            label="Unavailable"
            value={
              analytics.totalZones - zones.filter((z) => z.is_available).length
            }
            total={analytics.totalZones}
          />
        </MiniCard>

        <MiniCard title="Revenue per Zone (avg)">
          <div className="space-y-2 text-sm">
            {zones.slice(0, 6).map((z) => {
              const zoneShops = shops.filter((s) => s.zone_id === z.id);
              const avg =
                zoneShops.length > 0
                  ? Math.round(
                      zoneShops.reduce((a, b) => a + (b.monthly_rent || 0), 0) /
                        zoneShops.length
                    )
                  : 0;
              return (
                <div key={z.id} className="flex items-center justify-between">
                  <span className="truncate">{z.zone_name}</span>
                  <span className="tabular-nums">{fmtMoney(avg)}</span>
                </div>
              );
            })}
            {zones.length === 0 && (
              <div className="text-muted-foreground">No zones.</div>
            )}
          </div>
        </MiniCard>
      </div>

      {/* ======= Lists ======= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MiniCard title="Recent Seasons">
          <div className="space-y-2">
            {seasons.slice(0, 6).map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-lg border px-3 py-2 bg-background"
              >
                <span className="font-medium truncate">
                  {(s as any).name ?? s.id}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${
                    (s as any).is_active
                      ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                      : "bg-muted text-muted-foreground border-border"
                  }`}
                >
                  {(s as any).is_active ? "Active" : "Inactive"}
                </span>
              </div>
            ))}
            {seasons.length === 0 && (
              <div className="text-muted-foreground">No seasons yet.</div>
            )}
          </div>
        </MiniCard>

        <MiniCard title="Zone Utilization">
          <div className="space-y-3">
            {zones.slice(0, 6).map((z) => {
              const zShops = shops.filter((s) => s.zone_id === z.id);
              const util =
                z.max_shops > 0 ? (zShops.length / z.max_shops) * 100 : 0;
              return (
                <div key={z.id}>
                  <div className="flex justify-between text-sm">
                    <span className="truncate">{z.zone_name}</span>
                    <span className="tabular-nums">{util.toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${util}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {zones.length === 0 && (
              <div className="text-muted-foreground">No zones yet.</div>
            )}
          </div>
        </MiniCard>
      </div>

      {/* ======= Custom date modal ======= */}
      <Modal
        open={openCustomRange}
        onClose={() => setOpenCustomRange(false)}
        title="Custom Date Range"
        description="Choose a start and end date to filter analytics."
        size="md"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setOpenCustomRange(false)}
            >
              Close
            </Button>
            <Button
              onClick={() => {
                setOpenCustomRange(false);
                setPreset("custom");
                toast.success("Date range updated");
              }}
            >
              Apply
            </Button>
          </>
        }
      >
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">Start date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={dateRange.startDate}
              onChange={(e) =>
                setDateRange((r) => ({ ...r, startDate: e.target.value }))
              }
            />
          </div>
          <div>
            <label className="text-sm font-medium">End date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={dateRange.endDate}
              onChange={(e) =>
                setDateRange((r) => ({ ...r, endDate: e.target.value }))
              }
            />
          </div>
        </form>
      </Modal>
    </section>
  );
}

/** ================== UI bits ================== */
function StatCard({
  title,
  value,
  hint,
}: {
  title: string;
  value: React.ReactNode;
  hint?: string;
}) {
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-sm text-muted-foreground font-medium">{title}</h3>
        <BarChart3 className="h-4 w-4 text-muted-foreground/70" />
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight">{value}</div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </article>
  );
}

function MiniCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <div className="mt-3">{children}</div>
    </article>
  );
}

function Bar({
  label,
  value,
  total,
}: {
  label: string;
  value: number;
  total: number;
}) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span>{label}</span>
        <span className="tabular-nums">
          {value} / {total}
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-muted">
        <div
          className="h-2 rounded-full bg-primary"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
