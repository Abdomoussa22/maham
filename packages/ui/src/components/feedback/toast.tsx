"use client";
import * as React from "react";

type Variant = "success" | "error" | "info";
export type ToastInput =
  | { title?: string; description?: string; variant?: Variant }
  | string;
export type ToastItem = {
  id: string;
  title?: string;
  description?: string;
  variant: Variant;
};

const listeners = new Set<(t: ToastItem) => void>();

function toItem(input: ToastInput): ToastItem {
  const base: ToastItem = {
    id: Math.random().toString(36).slice(2),
    variant: "info",
  };
  if (typeof input === "string") return { ...base, title: input };
  return { ...base, ...input };
}
export const toast = {
  show(input: ToastInput) {
    const item = toItem(input);
    listeners.forEach((l) => l(item));
  },
  success(msg: string | Omit<ToastItem, "id" | "variant">) {
    typeof msg === "string"
      ? this.show({ title: msg, variant: "success" })
      : this.show({ ...msg, variant: "success" });
  },
  error(msg: string | Omit<ToastItem, "id" | "variant">) {
    typeof msg === "string"
      ? this.show({ title: msg, variant: "error" })
      : this.show({ ...msg, variant: "error" });
  },
  info(msg: string | Omit<ToastItem, "id" | "variant">) {
    typeof msg === "string"
      ? this.show({ title: msg, variant: "info" })
      : this.show({ ...msg, variant: "info" });
  },
};

export function Toaster({
  position = "top-right" as const,
}: {
  position?: "top-right" | "bottom-right" | "top-left" | "bottom-left";
}) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  React.useEffect(() => {
    const on = (t: ToastItem) => {
      setItems((xs) => [...xs, t]);
      setTimeout(() => setItems((xs) => xs.filter((i) => i.id !== t.id)), 2600);
    };
    listeners.add(on);
    return () => void listeners.delete(on);
  }, []);

  const pos = position.includes("bottom") ? "bottom-4" : "top-4";
  const left = position.includes("left") ? "left-4" : "right-4";

  return (
    <div
      className={`pointer-events-none fixed z-[60] ${pos} ${left} space-y-2`}
    >
      {items.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto min-w-[240px] max-w-xs rounded-xl border shadow-sm px-3 py-2 bg-card text-card-foreground ${
            t.variant === "success"
              ? "border-emerald-500/30"
              : t.variant === "error"
                ? "border-red-500/30"
                : "border-border"
          }`}
        >
          {t.title && <div className="text-sm font-medium">{t.title}</div>}
          {t.description && (
            <div className="text-xs text-muted-foreground mt-0.5">
              {t.description}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
