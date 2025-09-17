"use client";
import * as React from "react";
import { PercentRing } from "./PercentRing";
export type StatsCardProps = {
title: string;
value: string | number;
/** e.g. +32.40 or -18.45 */
delta?: number;
deltaLabel?: string; // e.g. "last month"
/** 0-100 */
progress?: number;
/** Tailwind color for ring (e.g. 'text-blue-500') */
ringClassName?: string;
/** Extra content under the main value */
subValue?: React.ReactNode;
className?: string;
};

function formatNumber(n: number | string) {
if (typeof n === "string") return n;
return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(n);
}

export function StatsCard({
title,
value,
delta,
deltaLabel = "",
progress,
ringClassName,
subValue,
className,
}: StatsCardProps) {
const isNeg = typeof delta === "number" && delta < 0;
const deltaColor = isNeg ? "text-red-500" : "text-emerald-500";
const deltaSign = typeof delta === "number" && delta > 0 ? "+" : "";


return (
<div
className={`rounded-2xl border bg-card text-card-foreground shadow-sm p-4 sm:p-5 flex items-center justify-between gap-4 ${className ?? ""}`}
>
<div className="min-w-0">
<div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
{title}
</div>
<div className="text-2xl font-semibold leading-none truncate">
{formatNumber(value)}
</div>
<div className="mt-2 flex items-center gap-2 text-sm">
{typeof delta === "number" && (
<span className={`font-medium ${deltaColor}`}>
{deltaSign}
{Math.abs(delta).toFixed(2)}%
</span>
)}
{deltaLabel && (
<span className="text-muted-foreground">{deltaLabel}</span>
)}
{subValue}
</div>
</div>


{typeof progress === "number" && (
<PercentRing
percent={progress}
ariaLabel={`${title} progress ${progress}%`}
className={ringClassName}
/>
)}
</div>
);
}