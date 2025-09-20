
"use client";
import * as React from "react";
import { Button, Modal } from "@maham/ui";
import { Plus, Pencil, Trash2, Calendar, MapPin } from "lucide-react";
import ManageZonesModal, { ZoneLite } from "./ManageZonesModal";

type Season = {
  id: string;
  title: string;
  start?: string; // YYYY-MM-DD
  end?: string; // YYYY-MM-DD
  status: "active" | "pending" | "ended";
  zones?: number; // optional count (لن نستخدمها الآن — سنعرض العدّ من التخصيص الحقيقي)
};

function formatDate(d?: string) {
  if (!d) return "—";
  try {
    const date = new Date(d);
    return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return d;
  }
}

// قائمة زونات تجريبية مؤقتًا (API لاحقًا)
const ALL_ZONES: ZoneLite[] = [
  { id: "fr", name: "France" },
  { id: "gr", name: "Greece" },
  { id: "in", name: "INDIA", disabled: true },
  { id: "it", name: "Italy" },
  { id: "mx", name: "Mexico" },
  { id: "es", name: "Spain" },
  { id: "us", name: "USA" },
  { id: "wd", name: "WebDev FreeLight" },
];

export default function Sessions() {
  const [seasons, setSeasons] = React.useState<Season[]>([
    { id: "1", title: "season 2024", start: "2025-09-09", end: "2025-09-26", status: "active", zones: 0 },
    { id: "2", title: "season 2025", start: "2025-09-01", end: "2025-12-31", status: "active", zones: 0 },
  ]);

  // خريطة تخصيص الزونات لكل سيزون (محليًا الآن)
  const [assignedBySeason, setAssignedBySeason] = React.useState<Record<string, string[]>>({
    // مثال مبدئي: "1": ["wd"]
  });

  // Manage Zones modal state
  const [zonesSeason, setZonesSeason] = React.useState<Season | null>(null);

  // مودالات CRUD الحالية
  const [openCreate, setOpenCreate] = React.useState(false);
  const [openEdit, setOpenEdit] = React.useState<Season | null>(null);
  const [openDelete, setOpenDelete] = React.useState<Season | null>(null);

  // فورم مشترك (create/edit)
  const [form, setForm] = React.useState<Partial<Season>>({ title: "", start: "", end: "", status: "active" });
  const resetForm = () => setForm({ title: "", start: "", end: "", status: "active" });

  // Handlers — نفس الموجود عندك
  function onCreate() { setForm({ title: "", start: "", end: "", status: "active" }); setOpenCreate(true); }
  function saveCreate() {
    if (!form.title) return alert("Please enter a season name");
    if (form.start && form.end && form.start > form.end) return alert("Start date must be before end date");
    const newItem: Season = { id: crypto.randomUUID(), title: String(form.title), start: form.start || undefined, end: form.end || undefined, status: (form.status as Season["status"]) || "active", zones: 0 };
    setSeasons((s) => [newItem, ...s]);
    setOpenCreate(false);
    resetForm();
  }
  function onEdit(s: Season) { setForm({ ...s }); setOpenEdit(s); }
  function saveEdit() {
    if (!openEdit) return;
    if (!form.title) return alert("Please enter a season name");
    if (form.start && form.end && form.start > form.end) return alert("Start date must be before end date");
    setSeasons((all) => all.map((x) => (x.id === openEdit.id ? ({ ...x, ...form, title: String(form.title) } as Season) : x)));
    setOpenEdit(null);
    resetForm();
  }
  function onDelete(s: Season) { setOpenDelete(s); }
  function confirmDelete() { if (!openDelete) return; setSeasons((all) => all.filter((x) => x.id !== openDelete.id)); setOpenDelete(null); }

  // فتح مودال إدارة المناطق لموسم معيّن
  function openManageZones(season: Season) {
    // تأكد من وجود مصفوفة مبدئية للتخصيص لهذا السيزون
    setAssignedBySeason((m) => (m[season.id] ? m : { ...m, [season.id]: [] }));
    setZonesSeason(season);
  }

  // onAssign / onUnassign بدون API حاليًا — نحدّث الحالة المحلية فقط
  async function assignZone(zoneId: string) {
    if (!zonesSeason) return;
    setAssignedBySeason((m) => {
      const cur = m[zonesSeason.id] ?? [];
      if (cur.includes(zoneId)) return m;
      return { ...m, [zonesSeason.id]: [zoneId, ...cur] };
    });
  }
  async function unassignZone(zoneId: string) {
    if (!zonesSeason) return;
    setAssignedBySeason((m) => ({ ...m, [zonesSeason.id]: (m[zonesSeason.id] ?? []).filter((id) => id !== zoneId) }));
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Season Management</h2>
          <p className="text-sm text-muted-foreground">Manage seasons, zones, and shops for your boulevard</p>
        </div>
        <Button onClick={onCreate} className="whitespace-nowrap inline-flex items-center gap-2">
          <Plus className="h-4 w-4" /> Create Season
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {seasons.map((s) => {
          const assigned = assignedBySeason[s.id]?.length ?? 0;
          return (
            <article key={s.id} className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold truncate">{s.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(s.start)}</span>
                      <span className="mx-1">→</span>
                      <span>{formatDate(s.end)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" /> Zones: {assigned}
                    </span>
                  </div>
                </div>
                <span className={
                  "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border " +
                  (s.status === "active"
                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                    : s.status === "pending"
                    ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                    : "bg-muted text-muted-foreground border-border")
                }>
                  {s.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" className="inline-flex items-center gap-2" onClick={() => openManageZones(s)}>
                  Manage Zones
                </Button>
                <Button variant="secondary" size="sm" className="inline-flex items-center gap-2" onClick={() => setOpenEdit(s)}>
                  <Pencil className="h-4 w-4" /> Edit
                </Button>
                <Button variant="destructive" size="sm" className="inline-flex items-center gap-2 col-span-2" onClick={() => onDelete(s)}>
                  <Trash2 className="h-4 w-4" /> Delete
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Create Season"
        description="Create a new season for your boulevard"
        size="md"
        footer={<><Button variant="secondary" onClick={() => setOpenCreate(false)}>Cancel</Button><Button onClick={saveCreate}>Create</Button></>}
      >
        <form className="space-y-3">
          <div>
            <label className="text-sm font-medium">Season title</label>
            <input className="mt-1 w-full rounded-lg border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g., Boulevard 2025" value={form.title ?? ""} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">Start date</label>
              <input type="date" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.start ?? ""} onChange={(e) => setForm((f) => ({ ...f, start: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium">End date</label>
              <input type="date" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.end ?? ""} onChange={(e) => setForm((f) => ({ ...f, end: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Status</label>
            <select className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={(form.status as string) ?? "active"} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Season["status"] }))}>
              <option value="active">active</option>
              <option value="pending">pending</option>
              <option value="ended">ended</option>
            </select>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Season"
        description={openEdit?.title}
        size="md"
        footer={<><Button variant="secondary" onClick={() => setOpenEdit(null)}>Cancel</Button><Button onClick={saveEdit}>Save changes</Button></>}
      >
        <form className="space-y-3">
          <div>
            <label className="text-sm font-medium">Season title</label>
            <input className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.title ?? ""} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">Start date</label>
              <input type="date" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.start ?? ""} onChange={(e) => setForm((f) => ({ ...f, start: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium">End date</label>
              <input type="date" className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={form.end ?? ""} onChange={(e) => setForm((f) => ({ ...f, end: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Status</label>
            <select className="mt-1 w-full rounded-lg border bg-background px-3 py-2" value={(form.status as string) ?? "active"} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Season["status"] }))}>
              <option value="active">active</option>
              <option value="pending">pending</option>
              <option value="ended">ended</option>
            </select>
          </div>
        </form>
      </Modal>

      {/* Delete confirm */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete season?"
        description={openDelete ? `This will permanently delete “${openDelete.title}”.` : undefined}
        size="sm"
        footer={<><Button variant="secondary" onClick={() => setOpenDelete(null)}>Cancel</Button><Button variant="destructive" onClick={confirmDelete}>Delete</Button></>}
      >
        <p className="text-sm text-muted-foreground">You can’t undo this action.</p>
      </Modal>

      {/* Manage Zones Modal (محلي الآن – API لاحقًا) */}
      {zonesSeason && (
        <ManageZonesModal
          open={!!zonesSeason}
          seasonTitle={zonesSeason.title}
          initialAssigned={assignedBySeason[zonesSeason.id] ?? []}
          zones={ALL_ZONES}
          onAssign={assignZone}
          onUnassign={unassignZone}
          onClose={() => setZonesSeason(null)}
        />
      )}
    </section>
  );
}
