"use client";
import * as React from "react";
import { DonutRing } from "../stats/DonutRing";

export type DonutUsageCardProps = {
  used: number;
  total: number;
  unit?: string; // e.g. GB
  className?: string;
  ringClassName?: string; // text-* color
  layout?: "vertical" | "horizontal"; // default vertical
  /** when vertical: where to render the text */
  textPlacement?: "inside" | "below"; // default inside
};

export function DonutUsageCard({
  used,
  total,
  unit = "GB",
  className,
  ringClassName,
  layout = "vertical",
  textPlacement = "inside",
}: DonutUsageCardProps) {
  const percent = total > 0 ? (used / total) * 100 : 0;
  const available = Math.max(0, 100 - percent);

  const verticalInside = (
    <div className="flex flex-col items-center my-auto">
      <DonutRing
        percent={percent}
        className={ringClassName ?? "text-blue-600"}
        trackColor="rgba(59,130,246,0.20)"
      >
        <div className="text-center leading-tight">
          <div className="text-3xl font-semibold tabular-nums">
            {used.toLocaleString()} {unit}
          </div>
          <div className="text-xs text-muted-foreground">
            Used of {total.toLocaleString()}
          </div>
        </div>
      </DonutRing>

      <ul className="mt-6 w-full">
        <li className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Available storage
            </span>
          </div>
          <span className="text-sm font-medium tabular-nums">
            {available.toFixed(0)}%
          </span>
        </li>
        <li className="flex items-center justify-between gap-3 border-t pt-3 mt-3">
          <div className="flex items-center gap-2 text-blue-500">
            <span className="h-2 w-2 rounded-full bg-current" />
            <span className="text-sm text-muted-foreground">
              Total used storage
            </span>
          </div>
          <span className="text-sm font-medium tabular-nums">
            {percent.toFixed(0)}%
          </span>
        </li>
      </ul>
    </div>
  );
  const verticalBelow = (
    <div className="flex flex-col items-center">
      <DonutRing
        percent={percent}
        className={ringClassName ?? "text-blue-600"}
        trackColor="rgba(59,130,246,0.20)"
      />
      <div className="mt-3 w-full text-left">
        <div className="text-2xl font-semibold tabular-nums">
          {used.toLocaleString()} {unit}
        </div>
        <div className="text-xs text-muted-foreground">
          Used of {total.toLocaleString()}
        </div>
      </div>
      <ul className="mt-6 w-full">
        <li className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Available storage
            </span>
          </div>
          <span className="text-sm font-medium tabular-nums">
            {available.toFixed(0)}%
          </span>
        </li>
        <li className="flex items-center justify-between gap-3 border-t pt-3 mt-3">
          <div className="flex items-center gap-2 text-blue-500">
            <span className="h-2 w-2 rounded-full bg-current" />
            <span className="text-sm text-muted-foreground">
              Total used storage
            </span>
          </div>
          <span className="text-sm font-medium tabular-nums">
            {percent.toFixed(0)}%
          </span>
        </li>
      </ul>
    </div>
  );
  const horizontal = (
    <div className="flex items-center gap-6">
      <DonutRing
        percent={percent}
        className={ringClassName ?? "text-blue-600"}
        trackColor="rgba(59,130,246,0.20)"
      >
        <div className="text-center leading-tight">
          <div className="text-2xl font-semibold tabular-nums">
            {used.toLocaleString()} {unit}
          </div>
          <div className="text-xs text-muted-foreground">
            Used of {total.toLocaleString()}
          </div>
        </div>
      </DonutRing>
      <div className="grow">
        <ul className="space-y-3">
          <li className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Available storage
              </span>
            </div>
            <span className="text-sm font-medium tabular-nums">
              {available.toFixed(0)}%
            </span>
          </li>
          <li className="flex items-center justify-between gap-3 border-t pt-3">
            <div className="flex items-center gap-2 text-blue-500">
              <span className="h-2 w-2 rounded-full bg-current" />
              <span className="text-sm text-muted-foreground">
                Total used storage
              </span>
            </div>
            <span className="text-sm font-medium tabular-nums">
              {percent.toFixed(0)}%
            </span>
          </li>
        </ul>
      </div>
    </div>
  );

  const content =
    layout === "horizontal"
      ? horizontal
      : textPlacement === "inside"
        ? verticalInside
        : verticalBelow;

  return (
    <div
      className={`rounded-2xl border bg-card text-card-foreground shadow-sm p-4 sm:p-5 ${className ?? ""}`}
    >
      {content}
    </div>
  );
}
