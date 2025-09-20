"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import {
  Plus,
  CalendarDays,
  CalendarClock,
  Clock,
  MapPin,
  Users,
  DollarSign,
  Wrench,
  Search,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

type StageStatus = "available" | "booked" | "maintenance" | "setup";

interface Stage {
  id: number;
  name: string;
  description: string;
  location: string;
  capacity: number;
  currentBooking?: string;
  status: StageStatus;
  nextEvent?: {
    name: string;
    date: string;
    time: string;
  };
  equipment: string[];
  pricePerHour: number;
}

const STATUS_OPTIONS: StageStatus[] = ["available", "booked", "maintenance", "setup"];

export default function StageManagement() {
  // seed (نفس بياناتك)
  const [stages] = useState<Stage[]>([
    {
      id: 1,
      name: "Main Stage",
      description: "Primary performance stage with full lighting and sound",
      location: "Central Plaza",
      capacity: 500,
      currentBooking: "Fashion Week Runway",
      status: "booked",
      nextEvent: { name: "Fashion Week Runway", date: "2024-01-25", time: "19:00" },
      equipment: ["Professional Lighting", "Sound System", "LED Backdrop", "Catwalk"],
      pricePerHour: 500,
    },
    {
      id: 2,
      name: "Community Stage",
      description: "Smaller stage for community events and performances",
      location: "North Wing",
      capacity: 150,
      status: "available",
      equipment: ["Basic Lighting", "Microphone System", "Small Sound System"],
      pricePerHour: 200,
    },
    {
      id: 3,
      name: "Exhibition Stage",
      description: "Multi-purpose stage for exhibitions and presentations",
      location: "East Gallery",
      capacity: 200,
      status: "maintenance",
      equipment: ["Projector", "Screen", "Basic Lighting", "Podium"],
      pricePerHour: 300,
    },
  ]);

  // KPIs
  const availableStages = stages.filter((s) => s.status === "available").length;
  const bookedStages = stages.filter((s) => s.status === "booked").length;
  const totalCapacity = stages.reduce((sum, s) => sum + s.capacity, 0);
  const averagePrice = stages.reduce((sum, s) => sum + s.pricePerHour, 0) / stages.length;

  // Filters
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | StageStatus>("all");

  const filtered = useMemo(() => {
    return stages.filter((s) => {
      const text = `${s.name} ${s.location} ${s.description}`.toLowerCase();
      const okText = !query || text.includes(query.toLowerCase());
      const okStatus = statusFilter === "all" || s.status === statusFilter;
      return okText && okStatus;
    });
  }, [stages, query, statusFilter]);

  // Booking modal
  const [openBooking, setOpenBooking] = useState(false);
  const [selectedStage, setSelectedStage] = useState<number | null>(null);
  const [bookingData, setBookingData] = useState({
    eventName: "",
    date: "",
    startTime: "",
    endTime: "",
    contactPerson: "",
    email: "",
  });

  function beginBooking(stageId?: number) {
    setSelectedStage(stageId ?? null);
    setOpenBooking(true);
  }

  function bookStage() {
    if (!selectedStage) {
      toast.error({ title: "Missing data", description: "Please select a stage" });
      return;
    }
    if (!bookingData.eventName || !bookingData.date || !bookingData.startTime || !bookingData.endTime) {
      toast.error({
        title: "Missing data",
        description: "Event name, date, start time and end time are required",
      });
      return;
    }
    // هنا ممكن توصلها بالـ API لاحقاً
    console.log("Booking stage:", selectedStage, bookingData);
    toast.success("Stage booked");
    setOpenBooking(false);
    setBookingData({ eventName: "", date: "", startTime: "", endTime: "", contactPerson: "", email: "" });
    setSelectedStage(null);
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="space-y-4 border-b pb-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">Stage Management</h2>
            <p className="text-sm text-muted-foreground">
              Manage stage bookings, equipment, and event scheduling
            </p>
          </div>
          <Button onClick={() => beginBooking()} className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" /> Book Stage
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr,220px] gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search by name, location or description…"
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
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
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard
          icon={<CheckCircle2 className="h-4 w-4" />}
          title="Available"
          value={availableStages}
          tint="bg-emerald-500/5 text-emerald-600"
        />
        <KpiCard
          icon={<CalendarClock className="h-4 w-4" />}
          title="Booked"
          value={bookedStages}
          tint="bg-blue-500/5 text-blue-600"
        />
        <KpiCard
          icon={<Users className="h-4 w-4" />}
          title="Total Capacity"
          value={totalCapacity}
          tint="bg-purple-500/5 text-purple-600"
        />
        <KpiCard
          icon={<DollarSign className="h-4 w-4" />}
          title="Avg Rate / h"
          value={`$${Math.round(averagePrice).toLocaleString()}`}
          tint="bg-orange-500/5 text-orange-600"
        />
      </div>

      {/* Grid of stages */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((stage) => (
          <article key={stage.id} className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base font-semibold truncate">{stage.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{stage.description}</p>

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" /> {stage.location}
                  </span>
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" /> {stage.capacity} ppl
                  </span>
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="h-4 w-4" /> ${stage.pricePerHour}/h
                  </span>
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Wrench className="h-4 w-4" /> {stage.equipment.length} equip.
                  </span>
                </div>
              </div>

              <StatusBadge status={stage.status} />
            </div>

            {stage.currentBooking && (
              <div className="mt-3 rounded-xl border bg-muted/30 p-3">
                <div className="text-sm font-medium">Current Booking</div>
                <div className="text-sm text-muted-foreground">{stage.currentBooking}</div>
                {stage.nextEvent && (
                  <div className="mt-1 inline-flex items-center gap-2 text-xs text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {stage.nextEvent.date} at {stage.nextEvent.time}
                  </div>
                )}
              </div>
            )}

            <div className="mt-3">
              <div className="text-sm font-medium mb-2">Equipment:</div>
              <div className="flex flex-wrap gap-1.5">
                {stage.equipment.map((item, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary" size="sm" className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" /> View Schedule
              </Button>
              <Button
                size="sm"
                className="inline-flex items-center gap-2"
                onClick={() => beginBooking(stage.id)}
                disabled={stage.status !== "available"}
              >
                <Plus className="h-4 w-4" /> Book Now
              </Button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border bg-background/40 p-8 text-center text-muted-foreground">
          No stages match your filters.
        </div>
      )}

      {/* Booking Modal */}
      <Modal
        open={openBooking}
        onClose={() => setOpenBooking(false)}
        title="Book a Stage"
        description="Select a stage and provide booking details"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenBooking(false)}>
              Cancel
            </Button>
            <Button onClick={bookStage}>Confirm Booking</Button>
          </>
        }
      >
        <form
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            bookStage();
          }}
        >
          <div>
            <label className="text-sm font-medium">Stage</label>
            <select
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={selectedStage ?? ""}
              onChange={(e) => setSelectedStage(Number(e.target.value))}
              required
            >
              <option value="">Select stage</option>
              {stages
                .filter((s) => s.status === "available" || s.id === selectedStage)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — ${s.pricePerHour}/h
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Event name</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={bookingData.eventName}
              onChange={(e) => setBookingData((f) => ({ ...f, eventName: e.target.value }))}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={bookingData.date}
              onChange={(e) => setBookingData((f) => ({ ...f, date: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Start time</label>
            <input
              type="time"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={bookingData.startTime}
              onChange={(e) => setBookingData((f) => ({ ...f, startTime: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">End time</label>
            <input
              type="time"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={bookingData.endTime}
              onChange={(e) => setBookingData((f) => ({ ...f, endTime: e.target.value }))}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Contact person</label>
            <input
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={bookingData.contactPerson}
              onChange={(e) => setBookingData((f) => ({ ...f, contactPerson: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
              value={bookingData.email}
              onChange={(e) => setBookingData((f) => ({ ...f, email: e.target.value }))}
            />
          </div>

          <div className="sm:col-span-2 mt-2">
            <Button type="submit" className="w-full sm:w-auto">
              Confirm Booking
            </Button>
          </div>
        </form>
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

function StatusBadge({ status }: { status: StageStatus }) {
  const cls =
    status === "available"
      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
      : status === "booked"
      ? "bg-blue-500/10 text-blue-600 border-blue-500/20"
      : status === "maintenance"
      ? "bg-red-500/10 text-red-600 border-red-500/20"
      : "bg-amber-500/10 text-amber-600 border-amber-500/20";

  const Icon =
    status === "available" ? CheckCircle2 : status === "booked" ? CalendarDays : status === "maintenance" ? AlertTriangle : Wrench;

  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${cls}`}>
      <Icon className="h-3.5 w-3.5" />
      <span className="ms-1 capitalize">{status}</span>
    </span>
  );
}
