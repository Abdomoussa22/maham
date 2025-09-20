
"use client";
import * as React from "react";
import { Modal, Button, toast } from "@maham/ui";
import { MapPin, Search, X, Plus, Loader2 } from "lucide-react";

export type ZoneLite = { id: string; name: string; disabled?: boolean };

export type ManageZonesModalProps = {
  open: boolean;
  seasonTitle: string;
  initialAssigned: string[];
  zones: ZoneLite[];
  onAssign: (zoneId: string) => Promise<void>;
  onUnassign: (zoneId: string) => Promise<void>;
  onClose: () => void;
};

export default function ManageZonesModal({
  open, seasonTitle, initialAssigned, zones, onAssign, onUnassign, onClose
}: ManageZonesModalProps) {
  const [query, setQuery] = React.useState("");
  const [assigned, setAssigned] = React.useState<string[]>(initialAssigned);
  const [pending, setPending] = React.useState<string | null>(null);
  React.useEffect(() => setAssigned(initialAssigned), [initialAssigned, open]);

  async function addZone(id: string) {
    if (assigned.includes(id)) return;
    try {
      setPending(id);
      await onAssign(id);
      setAssigned((xs) => [id, ...xs]);
      toast.success("Zone assigned successfully");
    } catch (e: any) {
      toast.error({ title: "Failed to assign", description: e?.message });
    } finally { setPending(null); }
  }
  async function removeZone(id: string) {
    try {
      setPending(id);
      await onUnassign(id);
      setAssigned((xs) => xs.filter((z) => z !== id));
      toast.success("Zone removed");
    } catch (e: any) {
      toast.error({ title: "Failed to remove", description: e?.message });
    } finally { setPending(null); }
  }

  const filtered = zones.filter((z) => z.name.toLowerCase().includes(query.toLowerCase()));
  const availableCount = filtered.filter((z) => !assigned.includes(z.id)).length;

  return (
    <Modal open={open} onClose={onClose} title={`Manage Zones for ${seasonTitle}`} description="Assign or unassign zones to this season" size="lg">
      <div className="space-y-2">
        <div className="text-sm font-medium">Assigned Zones</div>
        <div className="flex flex-wrap gap-2">
          {assigned.length === 0 && <div className="text-sm text-muted-foreground">No zones assigned yet</div>}
          {assigned.map((id) => {
            const z = zones.find((x) => x.id === id); if (!z) return null;
            const isBusy = pending === id;
            return (
              <span key={id} className="inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-1 text-sm shadow-sm">
                <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {z.name}</span>
                <button disabled={isBusy} onClick={() => removeZone(id)} className="rounded-full p-1 hover:bg-muted/50 disabled:opacity-60">
                  {isBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <X className="h-3.5 w-3.5" />}
                </button>
              </span>
            );
          })}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search zones..."
              className="w-full rounded-lg border bg-background pl-8 pr-3 py-2 outline-none focus:ring-2 focus:ring-primary/30"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <span className="shrink-0 rounded-full border px-2 py-1 text-xs text-muted-foreground">{availableCount} available</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-auto pr-1">
          {filtered.map((z) => {
            const already = assigned.includes(z.id);
            const isBusy = pending === z.id;
            return (
              <div key={z.id} className={"rounded-xl border bg-card shadow-sm px-3 py-2 flex items-center justify-between gap-3 " + (z.disabled ? "opacity-60" : "")}>
                <div className="inline-flex items-center gap-2 min-w-0">
                  <MapPin className="h-4 w-4" />
                  <span className="truncate font-medium">{z.name}</span>
                </div>
                <Button
                  variant={already ? "secondary" : undefined}
                  size="sm"
                  className="h-7 w-7 p-0"
                  disabled={z.disabled || isBusy}
                  onClick={() => (already ? removeZone(z.id) : addZone(z.id))}
                  aria-label={already ? "Remove" : "Add"}
                >
                  {isBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : already ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </div>
    </Modal>
  );
}
