"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Button, Modal, toast } from "@maham/ui";
import { Plus, Search, Calendar as CalIcon, Clock, Users, MapPin, Download, Eye } from "lucide-react";

/** ========= Types ========= */
interface Meeting {
  id: number;
  title: string;
  date: string;   // YYYY-MM-DD
  time: string;   // HH:mm
  duration: number; // minutes
  room: string;
  attendees: string[];
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}

/** ========= Utils ========= */
function toDate(date: string, time?: string) {
  const [y,m,d] = date.split("-").map(Number);
  const [hh,mm] = (time ?? "00:00").split(":").map(Number);
  return new Date(y, (m-1), d, hh, mm);
}
function fmtTimeLabel(t: string) {
  try { return new Date(`1970-01-01T${t}:00`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch { return t; }
}
function statusPill(status: Meeting['status']) {
  switch (status) {
    case 'scheduled': return "bg-sky-500/10 text-sky-400 border-sky-500/20";
    case 'ongoing': return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case 'completed': return "bg-muted text-muted-foreground border-border";
    case 'cancelled': return "bg-rose-500/10 text-rose-400 border-rose-500/20";
  }
}
function icsLine(s: string) { return s.replace(/\n/g, "\\n"); }
function exportICS(filename: string, events: Meeting[]) {
  const lines = [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Maham//Boulevard//EN'
  ];
  for (const e of events) {
    const start = toDate(e.date, e.time);
    const end = new Date(start.getTime() + e.duration*60000);
    const dt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${e.id}@maham`);
    lines.push(`DTSTAMP:${dt(new Date())}`);
    lines.push(`DTSTART:${dt(start)}`);
    lines.push(`DTEND:${dt(end)}`);
    lines.push(`SUMMARY:${icsLine(e.title)}`);
    lines.push(`LOCATION:${icsLine(e.room)}`);
    if (e.attendees?.length) lines.push(`ATTENDEE:${icsLine(e.attendees.join(', '))}`);
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\n')], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  toast.success("ICS exported");
}

/** ========= Component ========= */
export default function MeetingSchedule() {
  const [meetings, setMeetings] = useState<Meeting[]>([
    { id: 1, title: "Weekly Team Standup", date: "2024-01-16", time: "09:00", duration: 30, room: "Conference Room A", attendees: ["Sarah", "Mike", "Emily"], status: "scheduled" },
    { id: 2, title: "Q1 Planning Session", date: "2024-01-16", time: "14:00", duration: 120, room: "Board Room", attendees: ["Sarah", "James", "Emily", "Mike"], status: "scheduled" },
    { id: 3, title: "Client Presentation", date: "2024-01-15", time: "11:00", duration: 60, room: "Meeting Room B", attendees: ["Sarah", "Mike"], status: "completed" },
  ]);

  // Toolbar state
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<'all' | Meeting['status']>('all');
  const [rangeFilter, setRangeFilter] = useState<'today' | '7days' | 'all'>('all');

  // Modals
  const [openCreate, setOpenCreate] = useState(false);
  const [openView, setOpenView] = useState<Meeting | null>(null);

  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    duration: 60,
    room: "",
    attendees: "",
  });

  /** Derived */
  const todayISO = new Date().toISOString().split('T')[0];
  const todayMeetings = useMemo(() => meetings.filter(m => m.date === todayISO), [meetings, todayISO]);
  const upcomingMeetings = useMemo(() => meetings.filter(m => toDate(m.date) > new Date() && m.status === 'scheduled').sort((a,b)=>+toDate(a.date,a.time)-+toDate(b.date,b.time)), [meetings]);

  const filtered = useMemo(() => {
    const now = new Date();
    const inRange = (m: Meeting) => {
      if (rangeFilter === 'all') return true;
      if (rangeFilter === 'today') return m.date === todayISO;
      if (rangeFilter === '7days') {
        const d = toDate(m.date);
        const diff = (d.getTime() - now.getTime())/(1000*60*60*24);
        return diff >= -1 && diff <= 7; // include yesterday slightly
      }
      return true;
    };
    return meetings.filter(m => {
      const text = `${m.title} ${m.room} ${(m.attendees||[]).join(' ')}`.toLowerCase();
      const okText = !query || text.includes(query.toLowerCase());
      const okStatus = statusFilter === 'all' || m.status === statusFilter;
      return okText && okStatus && inRange(m);
    }).sort((a,b)=>+toDate(a.date,a.time)-+toDate(b.date,b.time));
  }, [meetings, query, statusFilter, rangeFilter, todayISO]);

  /** Handlers */
  function scheduleMeeting() {
    if (!form.title || !form.date || !form.time) {
      toast.error({ title: 'Missing info', description: 'Title, date and time are required.' });
      return;
    }
    const newItem: Meeting = {
      id: Date.now(),
      title: form.title,
      date: form.date,
      time: form.time,
      duration: Number(form.duration) || 60,
      room: form.room,
      attendees: form.attendees.split(',').map(a=>a.trim()).filter(Boolean),
      status: 'scheduled',
    };
    setMeetings(m => [...m, newItem]);
    setOpenCreate(false);
    setForm({ title: "", date: "", time: "", duration: 60, room: "", attendees: "" });
    toast.success("Meeting scheduled");
  }
  function updateStatus(id: number, status: Meeting['status']) {
    setMeetings(ms => ms.map(m => m.id === id ? { ...m, status } : m));
    toast.success("Status updated");
  }

  function exportUpcomingICS() {
    const items = filtered.filter(f => f.status !== 'cancelled');
    if (!items.length) return toast.error("No meetings to export");
    exportICS(`meetings_${new Date().toISOString().split('T')[0]}.ics`, items);
  }

  /** KPIs */
  const kpiToday = todayMeetings.length;
  const kpiUpcoming = upcomingMeetings.length;
  const kpiScheduled = meetings.filter(m => m.status === 'scheduled').length;
  const kpiCompleted = meetings.filter(m => m.status === 'completed').length;

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">Meeting Schedule</h2>
          <p className="text-sm text-muted-foreground">Schedule, manage, and track meetings and appointments</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search meetings…"
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select className="rounded-lg border bg-background px-3 py-2" value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value as any)}>
            <option value="all">All statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select className="rounded-lg border bg-background px-3 py-2" value={rangeFilter} onChange={(e)=>setRangeFilter(e.target.value as any)}>
            <option value="all">All dates</option>
            <option value="today">Today</option>
            <option value="7days">Next 7 days</option>
          </select>
          <Button variant="secondary" onClick={exportUpcomingICS} className="inline-flex items-center gap-2"><Download className="h-4 w-4" /> Export ICS</Button>
          <Button className="inline-flex items-center gap-2" onClick={()=>setOpenCreate(true)}><Plus className="h-4 w-4" /> Schedule</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard icon={<CalIcon className="h-4 w-4" />} label="Today's Meetings" value={kpiToday} tone="sky" />
        <KpiCard icon={<CalIcon className="h-4 w-4" />} label="Upcoming" value={kpiUpcoming} tone="violet" />
        <KpiCard icon={<Clock className="h-4 w-4" />} label="Scheduled" value={kpiScheduled} tone="emerald" />
        <KpiCard icon={<Clock className="h-4 w-4" />} label="Completed" value={kpiCompleted} tone="amber" />
      </div>

      {/* Today & Upcoming */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">Today's Meetings</h3>
          <div className="space-y-2">
            {todayMeetings.length ? todayMeetings.map(m => (
              <div key={m.id} className="rounded-lg border bg-background/40 p-3">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <div className="font-medium truncate">{m.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground flex items-center gap-3">
                      <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{fmtTimeLabel(m.time)} • {m.duration}m</span>
                      <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{m.room || '—'}</span>
                    </div>
                    {m.attendees?.length ? (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {m.attendees.map(a => (
                          <span key={a} className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground">{a}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${statusPill(m.status)}`}>{m.status}</span>
                </div>
              </div>
            )) : (
              <div className="rounded-lg border bg-background/40 p-6 text-center text-muted-foreground">No meetings scheduled for today</div>
            )}
          </div>
        </article>

        <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-semibold mb-3">Upcoming Meetings</h3>
          <div className="space-y-2">
            {upcomingMeetings.length ? upcomingMeetings.slice(0,6).map(m => (
              <div key={m.id} className="rounded-lg border bg-background/40 p-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-medium truncate">{m.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{m.date} at {fmtTimeLabel(m.time)} — {m.room || '—'}</div>
                </div>
                <Button size="sm" variant="secondary" className="h-7 px-2" onClick={()=>setOpenView(m)}>
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            )) : (
              <div className="rounded-lg border bg-background/40 p-6 text-center text-muted-foreground">No upcoming meetings</div>
            )}
          </div>
        </article>
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <Th>Meeting</Th>
                <Th>Date & Time</Th>
                <Th>Duration</Th>
                <Th>Room</Th>
                <Th>Attendees</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id} className="border-b hover:bg-muted/30">
                  <Td className="font-medium">{m.title}</Td>
                  <Td>{m.date} {fmtTimeLabel(m.time)}</Td>
                  <Td>{m.duration} min</Td>
                  <Td>{m.room || '—'}</Td>
                  <Td>
                    <div className="flex flex-wrap gap-1 max-w-[22rem]">
                      {m.attendees.map(a => (
                        <span key={a} className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground">{a}</span>
                      ))}
                    </div>
                  </Td>
                  <Td>
                    <select
                      value={m.status}
                      onChange={(e)=>updateStatus(m.id, e.target.value as Meeting['status'])}
                      className="rounded-md border bg-background px-2 py-1 text-xs"
                    >
                      <option value="scheduled">Scheduled</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </Td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <Td colSpan={6} className="text-center py-10 text-muted-foreground">No meetings match your filters.</Td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={()=>setOpenCreate(false)}
        title="Schedule Meeting"
        description="Create and schedule a new meeting"
        size="lg"
        footer={<><Button variant="secondary" onClick={()=>setOpenCreate(false)}>Cancel</Button><Button onClick={scheduleMeeting}>Schedule</Button></>}
      >
        <form
          onSubmit={(e)=>{ e.preventDefault(); scheduleMeeting(); }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <div className="sm:col-span-2">
            <label className="text-sm font-medium">Title</label>
            <input className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.title} onChange={(e)=>setForm(f=>({...f, title: e.target.value}))} />
          </div>
          <div>
            <label className="text-sm font-medium">Date</label>
            <input type="date" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.date} onChange={(e)=>setForm(f=>({...f, date: e.target.value}))} />
          </div>
          <div>
            <label className="text-sm font-medium">Time</label>
            <input type="time" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.time} onChange={(e)=>setForm(f=>({...f, time: e.target.value}))} />
          </div>
          <div>
            <label className="text-sm font-medium">Duration (minutes)</label>
            <input type="number" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.duration} onChange={(e)=>setForm(f=>({...f, duration: Number(e.target.value)}))} />
          </div>
          <div>
            <label className="text-sm font-medium">Room</label>
            <input className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.room} onChange={(e)=>setForm(f=>({...f, room: e.target.value}))} />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium">Attendees (comma separated)</label>
            <input className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.attendees} onChange={(e)=>setForm(f=>({...f, attendees: e.target.value}))} />
          </div>
          <div className="sm:col-span-2 mt-2">
            <Button type="submit">Schedule</Button>
          </div>
        </form>
      </Modal>

      {/* View Modal */}
      <Modal
        open={!!openView}
        onClose={()=>setOpenView(null)}
        title="Meeting Details"
        description={openView?.title}
        size="md"
        footer={<Button onClick={()=>setOpenView(null)}>Close</Button>}
      >
        {openView && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Detail label="Date" value={openView.date} />
            <Detail label="Time" value={fmtTimeLabel(openView.time)} />
            <Detail label="Duration" value={`${openView.duration} minutes`} />
            <Detail label="Room" value={openView.room || '—'} />
            <div className="sm:col-span-2">
              <label className="text-sm font-medium">Attendees</label>
              <div className="mt-1 flex flex-wrap gap-1">
                {openView.attendees.map(a => (
                  <span key={a} className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground">{a}</span>
                ))}
              </div>
            </div>
            <Detail label="Status" value={openView.status} />
          </div>
        )}
      </Modal>
    </section>
  );
}

/** ========= Reusable bits ========= */
function Th({ children }: { children: React.ReactNode }) {
  return <th className="text-left p-3 font-medium text-muted-foreground">{children}</th>;
}
function Td({ children, className = "", colSpan }: { children: React.ReactNode; className?: string; colSpan?: number }) {
  return <td colSpan={colSpan} className={`p-3 align-top ${className}`}>{children}</td>;
}
function KpiCard({ label, value, icon, tone }: { label: string; value: React.ReactNode; icon: React.ReactNode; tone: 'sky'|'violet'|'emerald'|'amber' }) {
  const toneMap: Record<string, string> = { sky: 'text-sky-400 bg-sky-500/20', violet: 'text-violet-400 bg-violet-500/20', emerald: 'text-emerald-400 bg-emerald-500/20', amber: 'text-amber-400 bg-amber-500/20' };
  const [textCls, bgCls] = toneMap[tone].split(' ');
  return (
    <article className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">{label}</div>
        <span className={`inline-flex items-center justify-center h-7 w-7 rounded-full ${bgCls}`}>{icon}</span>
      </div>
      <div className={`mt-1 text-3xl font-semibold tracking-tight ${textCls}`}>{value}</div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div className={`h-1.5 rounded-full ${bgCls}`} style={{ width: '64%' }} />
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
