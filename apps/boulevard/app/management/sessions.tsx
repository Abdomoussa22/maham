"use client";
import * as React from "react";
import { Button } from "@maham/ui";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function Sessions() {
  const seasons = [
    { id: 1, title: "season 2025", status: "active" },
    { id: 2, title: "season 2024", status: "active" },
    { id: 3, title: "season 2023", status: "pinding" },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Season Management
          </h2>
          <p className="text-sm text-muted-foreground">
            {" "}
            Manage seasons, zones, and shops for your boulevard
          </p>
        </div>
        <Button className="whitespace-nowrap inline-flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Create Season
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {seasons.map((s) => (
          <article
            key={s.id}
            className="rounded-2xl border bg-card p-4 sm:p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold">{s.title}</h3>
                <div className="mt-1 text-xs text-muted-foreground">
                  State: {s.status}
                </div>
              </div>
              <span className="inline-flex items-center rounded-full bg-primary/10 text-primary text-xs px-2 py-0.5">
                {s.status}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="inline-flex items-center gap-2"
              >
                <Pencil className="h-4 w-4" /> Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                className="inline-flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
