"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import boulevardApi from "../services/boulevardApi";
import {
  BlvBoulevardSeasonZone,
  BlvBoulevardSeason,
  CreateZoneRequest,
} from "../types/api";
import { Button, Modal, toast } from "@maham/ui";
import { Plus, Pencil, Trash2, Search, MapPin } from "lucide-react";

export default function ZoneManagement() {
  const [zones, setZones] = useState<BlvBoulevardSeasonZone[]>([]);
  const [seasons, setSeasons] = useState<BlvBoulevardSeason[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modals
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<BlvBoulevardSeasonZone | null>(null);
  const [openDelete, setOpenDelete] = useState<BlvBoulevardSeasonZone | null>(
    null
  );

  // Filters (اختياري)
  const [query, setQuery] = useState("");
  const [seasonFilter, setSeasonFilter] = useState<number | "all">("all");

  // Form
  const [formData, setFormData] = useState<CreateZoneRequest>({
    season_id: 0,
    zone_name: "",
    zone_description: "",
    zone_area: 0,
    max_shops: 0,
    rental_price_per_sqm: 0,
    is_available: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      const [zonesResponse, seasonsResponse] = await Promise.all([
        boulevardApi.zones.getAll(),
        boulevardApi.seasons.getAll(),
      ]);
      setZones((zonesResponse as any).data ?? zonesResponse ?? []);
      setSeasons((seasonsResponse as any).data ?? seasonsResponse ?? []);
    } catch (err: any) {
      setError("Failed to load data");
      console.error(err);
      toast.error({ title: "Load failed", description: err?.message ?? "" });
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      season_id: 0,
      zone_name: "",
      zone_description: "",
      zone_area: 0,
      max_shops: 0,
      rental_price_per_sqm: 0,
      is_available: true,
    });
  }

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault?.();
    try {
      if (openEdit) {
        await boulevardApi.zones.update(openEdit.id, formData);
        toast.success("Zone updated");
        setOpenEdit(null);
      } else {
        await boulevardApi.zones.create(formData);
        toast.success("Zone created");
        setOpenCreate(false);
      }
      resetForm();
      await loadData();
    } catch (err: any) {
      setError("Failed to save zone");
      console.error(err);
      toast.error({ title: "Save failed", description: err?.message ?? "" });
    }
  }

  async function confirmDelete() {
    if (!openDelete) return;
    try {
      // بعض الـ APIs تتوقع مصفوفة IDs — لو عندك كده غيّر للسطر التالي:
      // await boulevardApi.zones.delete([openDelete.id] as any);
      await boulevardApi.zones.delete(openDelete.id as any);
      toast.success("Zone deleted");
      setOpenDelete(null);
      await loadData();
    } catch (err: any) {
      setError("Failed to delete zone");
      console.error(err);
      toast.error({ title: "Delete failed", description: err?.message ?? "" });
    }
  }

  function beginCreate() {
    resetForm();
    setOpenCreate(true);
  }
  function beginEdit(z: BlvBoulevardSeasonZone) {
    setOpenEdit(z);
    setFormData({
      season_id: z.season_id,
      zone_name: z.zone_name,
      zone_description: z.zone_description || "",
      zone_area: z.zone_area,
      max_shops: z.max_shops,
      rental_price_per_sqm: z.rental_price_per_sqm,
      is_available: z.is_available,
    });
  }

  const filtered = zones.filter((z) => {
    const text = `${z.zone_name} ${z.zone_description ?? ""}`.toLowerCase();
    const matchesText = !query || text.includes(query.toLowerCase());
    const matchesSeason =
      seasonFilter === "all" || z.season_id === seasonFilter;
    return matchesText && matchesSeason;
  });

  if (loading) {
    return (
      <div className="rounded-2xl border bg-card p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border bg-background/40 p-4 space-y-3"
            >
              <div className="h-5 w-2/3 rounded bg-muted" />
              <div className="h-4 w-1/2 rounded bg-muted" />
              <div className="h-24 rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">
            Zone Management
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage and configure zones within the boulevard system
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <div className="relative grow sm:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search zones…"
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="rounded-lg border bg-background px-3 py-2"
            value={seasonFilter}
            onChange={(e) =>
              setSeasonFilter(
                e.target.value === "all" ? "all" : Number(e.target.value)
              )
            }
          >
            <option value="all">All seasons</option>
            {seasons.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <Button
            className="whitespace-nowrap inline-flex items-center gap-2"
            onClick={beginCreate}
          >
            <Plus className="h-4 w-4" /> Add Zone
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 px-4 py-3">
          {error}
        </div>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((zone) => (
          <article
            key={zone.id}
            className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base font-semibold truncate">
                  {zone.zone_name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {zone.zone_description || "—"}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-y-1 text-sm">
                  <div>Area: {zone.zone_area} sqm</div>
                  <div>Max shops: {zone.max_shops}</div>
                  <div>Price: {zone.rental_price_per_sqm}/sqm</div>
                  <div className="inline-flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${zone.is_available ? "bg-emerald-500" : "bg-red-500"}`}
                    />
                    <span className="text-muted-foreground">
                      {zone.is_available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span className="ms-1">Season #{zone.season_id}</span>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="inline-flex items-center gap-2"
                onClick={() => beginEdit(zone)}
              >
                <Pencil className="h-4 w-4" /> Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                className="inline-flex items-center gap-2"
                onClick={() => setOpenDelete(zone)}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && !loading && (
        <div className="rounded-xl border bg-background/40 p-8 text-center text-muted-foreground">
          No zones match your filters.
        </div>
      )}

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add New Zone"
        description="Create a zone and link it to a season"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Create</Button>
          </>
        }
      >
        <ZoneForm
          seasons={seasons}
          form={formData}
          setForm={setFormData}
          onSubmit={handleSubmit}
          submitLabel="Create Zone"
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Zone"
        description={openEdit?.zone_name}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenEdit(null)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Save changes</Button>
          </>
        }
      >
        <ZoneForm
          seasons={seasons}
          form={formData}
          setForm={setFormData}
          onSubmit={handleSubmit}
          submitLabel="Save"
        />
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete zone?"
        description={
          openDelete
            ? `This will permanently delete “${openDelete.zone_name}”.`
            : undefined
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
        <p className="text-sm text-muted-foreground">
          You can’t undo this action.
        </p>
      </Modal>
    </section>
  );
}

function ZoneForm({
  seasons,
  form,
  setForm,
  onSubmit,
  submitLabel,
}: {
  seasons: BlvBoulevardSeason[];
  form: CreateZoneRequest;
  setForm: React.Dispatch<React.SetStateAction<CreateZoneRequest>>;
  onSubmit: (e?: React.FormEvent) => void;
  submitLabel: string;
}) {
  return (
    <form
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(e);
      }}
    >
      <div>
        <label className="text-sm font-medium">Season</label>
        <select
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.season_id}
          onChange={(e) =>
            setForm((f) => ({ ...f, season_id: Number(e.target.value) }))
          }
          required
        >
          <option value={0}>Select season</option>
          {seasons.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Zone name</label>
        <input
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.zone_name}
          onChange={(e) =>
            setForm((f) => ({ ...f, zone_name: e.target.value }))
          }
          required
        />
      </div>

      <div className="sm:col-span-2">
        <label className="text-sm font-medium">Description</label>
        <textarea
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          rows={3}
          value={form.zone_description}
          onChange={(e) =>
            setForm((f) => ({ ...f, zone_description: e.target.value }))
          }
        />
      </div>

      <div>
        <label className="text-sm font-medium">Zone area (sqm)</label>
        <input
          type="number"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.zone_area}
          onChange={(e) =>
            setForm((f) => ({ ...f, zone_area: Number(e.target.value) }))
          }
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Max shops</label>
        <input
          type="number"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.max_shops}
          onChange={(e) =>
            setForm((f) => ({ ...f, max_shops: Number(e.target.value) }))
          }
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Price / sqm</label>
        <input
          type="number"
          step="0.01"
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          value={form.rental_price_per_sqm}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              rental_price_per_sqm: Number(e.target.value),
            }))
          }
          required
        />
      </div>

      <div className="sm:self-end">
        <label className="inline-flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={form.is_available}
            onChange={(e) =>
              setForm((f) => ({ ...f, is_available: e.target.checked }))
            }
          />
          Available
        </label>
      </div>

      <div className="sm:col-span-2 mt-2">
        <Button type="submit" className="w-full sm:w-auto">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
