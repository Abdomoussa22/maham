"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import boulevardApi from "../services/boulevardApi";
import {
  BlvBoulevardShop,
  BlvBoulevardSeasonZone,
  BlvBoulevardShopCategory,
  BlvBoulevardShopStatus,
  CreateShopRequest,
} from "../types/api";
import { Button, Modal, toast } from "@maham/ui";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  MapPin,
  Store,
  ImagePlus,
  X,
} from "lucide-react";

// ---- util: يطبع أي استجابة Array مهما كان شكلها
function toArray<T = any>(input: any): T[] {
  const candidates = [
    input,
    input?.data,
    input?.data?.items,
    input?.items,
    input?.results,
    input?.payload,
  ];
  for (const c of candidates) if (Array.isArray(c)) return c as T[];
  return [];
}

export default function ShopManagement() {
  const [shops, setShops] = useState<BlvBoulevardShop[]>([]);
  const [zones, setZones] = useState<BlvBoulevardSeasonZone[]>([]);
  const [categories, setCategories] = useState<BlvBoulevardShopCategory[]>([]);
  const [statuses, setStatuses] = useState<BlvBoulevardShopStatus[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // tabs
  const [activeTab, setActiveTab] = useState<"shops" | "categories" | "statuses">("shops");

  // filters (shops)
  const [query, setQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState<number | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<number | "all">("all");
  const [statusFilter, setStatusFilter] = useState<number | "all">("all");

  // modals
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<BlvBoulevardShop | null>(null);
  const [openDelete, setOpenDelete] = useState<BlvBoulevardShop | null>(null);

  // form
  const emptyForm: CreateShopRequest = {
    zone_id: 0,
    category_id: 0,
    status_id: 0,
    shop_name: "",
    shop_description: "",
    shop_area: 0,
    monthly_rent: 0,
    owner_name: "",
    owner_contact: "",
    owner_email: "",
    lease_start_date: "",
    lease_end_date: "",
    is_active: true,
  };
  const [formData, setFormData] = useState<CreateShopRequest>(emptyForm);

  // images (معاينة فقط الآن)
  const [images, setImages] = useState<File[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      const [shopsRes, zonesRes, categoriesRes, statusesRes] = await Promise.all([
        boulevardApi.shops.getAll(),
        boulevardApi.zones.getAll(),
        boulevardApi.categories.getAll(),
        boulevardApi.statuses.getAll(),
      ]);
      setShops(toArray<BlvBoulevardShop>(shopsRes));
      setZones(toArray<BlvBoulevardSeasonZone>(zonesRes));
      setCategories(toArray<BlvBoulevardShopCategory>(categoriesRes));
      setStatuses(toArray<BlvBoulevardShopStatus>(statusesRes));
    } catch (err: any) {
      setError("Failed to load data");
      toast.error({ title: "Load failed", description: err?.message ?? "" });
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData(emptyForm);
    setOpenEdit(null);
    setOpenCreate(false);
    setImages([]); // امسح المعاينات
  }

  function beginCreate() {
    resetForm();
    setOpenCreate(true);
  }

  function beginEdit(s: BlvBoulevardShop) {
    setOpenEdit(s);
    setFormData({
      zone_id: s.zone_id,
      category_id: s.category_id,
      status_id: s.status_id,
      shop_name: s.shop_name,
      shop_description: s.shop_description || "",
      shop_area: s.shop_area,
      monthly_rent: s.monthly_rent,
      owner_name: s.owner_name || "",
      owner_contact: s.owner_contact || "",
      owner_email: s.owner_email || "",
      lease_start_date: s.lease_start_date || "",
      lease_end_date: s.lease_end_date || "",
      is_active: s.is_active,
    });
    setImages([]); // ابدأ من غير صور
  }

  async function submitForm(e?: React.FormEvent) {
    e?.preventDefault?.();
    try {
      if (openEdit) {
        await boulevardApi.shops.update(openEdit.id, formData);
        toast.success("Shop updated");
        setOpenEdit(null);
      } else {
        await boulevardApi.shops.create(formData);
        toast.success("Shop created");
        setOpenCreate(false);
      }
      resetForm();
      await loadData();
    } catch (err: any) {
      setError("Failed to save shop");
      toast.error({ title: "Save failed", description: err?.message ?? "" });
      console.error(err);
    }
  }

  async function confirmDelete() {
    if (!openDelete) return;
    try {
      await boulevardApi.shops.delete(openDelete.id as any);
      toast.success("Shop deleted");
      setOpenDelete(null);
      await loadData();
    } catch (err: any) {
      setError("Failed to delete shop");
      toast.error({ title: "Delete failed", description: err?.message ?? "" });
      console.error(err);
    }
  }

  // derived (بحارس يضمن Array)
  const shopsList = Array.isArray(shops) ? shops : [];
  const filteredShops = shopsList.filter((s) => {
    const text = `${s.shop_name} ${s.shop_description ?? ""} ${s.owner_name ?? ""}`.toLowerCase();
    const okText = !query || text.includes(query.toLowerCase());
    const okZone = zoneFilter === "all" || s.zone_id === Number(zoneFilter);
    const okCat = categoryFilter === "all" || s.category_id === Number(categoryFilter);
    const okStatus = statusFilter === "all" || s.status_id === Number(statusFilter);
    return okText && okZone && okCat && okStatus;
  });

  if (loading) {
    return (
      <div className="rounded-2xl border bg-card p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-background/40 p-4 space-y-3">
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
      {/* Header + filters */}
      <div className="space-y-4 border-b pb-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">Shop Management</h2>
            <p className="text-sm text-muted-foreground">
              Comprehensive management system for shops and retail spaces
            </p>
          </div>
          {activeTab === "shops" && (
            <Button className="whitespace-nowrap inline-flex items-center gap-2" onClick={beginCreate}>
              <Plus className="h-4 w-4" /> Add Shop
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(["shops", "categories", "statuses"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-3 py-1.5 text-sm capitalize transition ${
                activeTab === tab ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Filters (shops only) */}
        {activeTab === "shops" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
            <div className="relative md:col-span-2">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search shops, owners…"
                className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <select
              className="rounded-lg border bg-background px-3 py-2"
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
            >
              <option value="all">All zones</option>
              {zones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.zone_name}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:col-span-2">
              <select
                className="rounded-lg border bg-background px-3 py-2"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value === "all" ? "all" : Number(e.target.value))
                }
              >
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.category_name}
                  </option>
                ))}
              </select>
              <select
                className="rounded-lg border bg-background px-3 py-2"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
              >
                <option value="all">All statuses</option>
                {statuses.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.status_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 px-4 py-3">
          {error}
        </div>
      )}

      {/* Shops grid */}
      {activeTab === "shops" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredShops.map((shop) => (
            <article key={shop.id} className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold truncate inline-flex items-center gap-2">
                    <Store className="h-4 w-4" /> {shop.shop_name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {shop.shop_description || "—"}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-y-1 text-sm">
                    <div>Area: {shop.shop_area} sqm</div>
                    <div>Rent: {shop.monthly_rent}/month</div>
                    <div>Status: {statuses.find((s) => s.id === shop.status_id)?.status_name ?? "—"}</div>
                    <div>Category: {categories.find((c) => c.id === shop.category_id)?.category_name ?? "—"}</div>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="ms-1 truncate max-w-[120px]">
                    {zones.find((z) => z.id === shop.zone_id)?.zone_name ?? `#${shop.zone_id}`}
                  </span>
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-2 text-sm ${
                    shop.is_active ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      shop.is_active ? "bg-emerald-500" : "bg-red-500"
                    }`}
                  />
                  {shop.is_active ? "Active" : "Inactive"}
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="inline-flex items-center gap-2"
                    onClick={() => beginEdit(shop)}
                  >
                    <Pencil className="h-4 w-4" /> Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="inline-flex items-center gap-2"
                    onClick={() => setOpenDelete(shop)}
                  >
                    <Trash2 className="h-4 w-4" /> Delete
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Categories grid */}
      {activeTab === "categories" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.map((category) => (
            <article key={category.id} className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
              <h3 className="text-base font-semibold">{category.category_name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {category.category_description || "—"}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 text-sm">
                <span
                  className={`h-2 w-2 rounded-full ${
                    category.is_active ? "bg-emerald-500" : "bg-red-500"
                  }`}
                />
                <span className="text-muted-foreground">
                  {category.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Statuses grid */}
      {activeTab === "statuses" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {statuses.map((status) => (
            <article key={status.id} className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
              <h3 className="text-base font-semibold">{status.status_name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {status.status_description || "—"}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 text-sm">
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.is_active ? "bg-emerald-500" : "bg-red-500"
                  }`}
                />
                <span className="text-muted-foreground">
                  {status.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Empty state */}
      {((activeTab === "shops" && filteredShops.length === 0) ||
        (activeTab === "categories" && categories.length === 0) ||
        (activeTab === "statuses" && statuses.length === 0)) && (
        <div className="rounded-xl border bg-background/40 p-8 text-center text-muted-foreground">
          No {activeTab} found.
        </div>
      )}

      {/* Create Modal */}
      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add New Shop"
        description="Fill in the details below to create a new shop."
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button onClick={submitForm}>Save Shop</Button>
          </>
        }
      >
        <ShopForm
          zones={zones}
          categories={categories}
          statuses={statuses}
          form={formData}
          setForm={setFormData}
          images={images}
          setImages={setImages}
          onSubmit={submitForm}
          submitLabel="Save Shop"
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!openEdit}
        onClose={() => setOpenEdit(null)}
        title="Edit Shop"
        description={openEdit?.shop_name}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpenEdit(null)}>
              Cancel
            </Button>
            <Button onClick={submitForm}>Save changes</Button>
          </>
        }
      >
        <ShopForm
          zones={zones}
          categories={categories}
          statuses={statuses}
          form={formData}
          setForm={setFormData}
          images={images}
          setImages={setImages}
          onSubmit={submitForm}
          submitLabel="Save"
        />
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={!!openDelete}
        onClose={() => setOpenDelete(null)}
        title="Delete shop?"
        description={
          openDelete ? `This will permanently delete “${openDelete.shop_name}”.` : undefined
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

/** Reusable Form with image upload + live preview */
function ShopForm({
  zones,
  categories,
  statuses,
  form,
  setForm,
  images,
  setImages,
  onSubmit,
  submitLabel,
}: {
  zones: BlvBoulevardSeasonZone[];
  categories: BlvBoulevardShopCategory[];
  statuses: BlvBoulevardShopStatus[];
  form: CreateShopRequest;
  setForm: React.Dispatch<React.SetStateAction<CreateShopRequest>>;
  images: File[];
  setImages: React.Dispatch<React.SetStateAction<File[]>>;
  onSubmit: (e?: React.FormEvent) => void;
  submitLabel: string;
}) {
  function onPickFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    setImages((prev) => [...prev, ...files]);
  }
  function removeImage(ix: number) {
    setImages((prev) => prev.filter((_, i) => i !== ix));
  }

  return (
    <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); onSubmit(e); }}>
      {/* الصف الأول: الاسم + المنطقة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">Shop name</label>
          <input
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
            value={form.shop_name}
            onChange={(e) => setForm((f) => ({ ...f, shop_name: e.target.value }))}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium">Zone</label>
          <select
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
            value={form.zone_id}
            onChange={(e) => setForm((f) => ({ ...f, zone_id: Number(e.target.value) }))}
            required
          >
            <option value={0}>Select Zone</option>
            {zones.map((z) => (
              <option key={z.id} value={z.id}>
                {z.zone_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* الصف الثاني: المساحة + الإيجار + الحالة */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-sm font-medium">Shop area (sqm)</label>
          <input
            type="number"
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
            value={form.shop_area}
            onChange={(e) => setForm((f) => ({ ...f, shop_area: Number(e.target.value) }))}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium">Monthly rent</label>
          <input
            type="number"
            step="0.01"
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
            value={form.monthly_rent}
            onChange={(e) => setForm((f) => ({ ...f, monthly_rent: Number(e.target.value) }))}
            required
          />
        </div>
        <div className="sm:self-end">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
            />
            Active
          </label>
        </div>
      </div>

      {/* الصف الثالث: التصنيف + الحالة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">Category</label>
          <select
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
            value={form.category_id}
            onChange={(e) => setForm((f) => ({ ...f, category_id: Number(e.target.value) }))}
            required
          >
            <option value={0}>Select Category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.category_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Status</label>
          <select
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
            value={form.status_id}
            onChange={(e) => setForm((f) => ({ ...f, status_id: Number(e.target.value) }))}
            required
          >
            <option value={0}>Select Status</option>
            {statuses.map((s) => (
              <option key={s.id} value={s.id}>
                {s.status_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* الوصف */}
      <div>
        <label className="text-sm font-medium">Description</label>
        <textarea
          className="mt-1 w-full rounded-lg border bg-background px-3 py-2"
          rows={3}
          value={form.shop_description}
          onChange={(e) => setForm((f) => ({ ...f, shop_description: e.target.value }))}
        />
      </div>

      {/* رفع الصور + المعاينة */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Images</label>
        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 cursor-pointer bg-background hover:bg-muted">
            <ImagePlus className="h-4 w-4" /> Upload Images
            <input type="file" accept="image/*" multiple className="hidden" onChange={onPickFiles} />
          </label>
          {images.length > 0 && (
            <span className="text-xs text-muted-foreground">{images.length} selected</span>
          )}
        </div>
        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {images.map((file, ix) => {
              const url = URL.createObjectURL(file);
              return (
                <div key={ix} className="relative h-20 rounded-lg overflow-hidden border bg-background">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={file.name}
                    className="h-full w-full object-cover"
                    onLoad={() => URL.revokeObjectURL(url)}
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(ix)}
                    className="absolute top-1 right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/50 text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="pt-1">
        <Button type="submit" className="w-full sm:w-auto">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
