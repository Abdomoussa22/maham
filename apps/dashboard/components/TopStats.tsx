"use client";
import * as React from "react";
import { StatsCard } from "@maham/ui";

const cards = [
  {
    title: "Total Images",
    value: "36,476 GB",
    delta: 32.4,
    deltaLabel: "last month",
    progress: 32,
    ringClassName: "text-blue-500",
  },
  {
    title: "Total Videos",
    value: "53,406 GB",
    delta: -18.45,
    deltaLabel: "last month",
    progress: 48,
    ringClassName: "text-indigo-500",
  },
  {
    title: "Total Documents",
    value: "90,875 GB",
    delta: 20.34,
    deltaLabel: "last month",
    progress: 89,
    ringClassName: "text-red-500",
  },
  {
    title: "Total Musics",
    value: "63,076 GB",
    delta: 14.45,
    deltaLabel: "last month",
    progress: 45,
    ringClassName: "text-blue-600",
  },
] as const;

export default function TopStats() {
  return (
    <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <StatsCard key={c.title} {...c} />
      ))}
    </div>
  );
}
