"use client";
import * as React from "react";
export type PercentRingProps = {
/** 0 → 100 */
percent: number;
/** px */
size?: number;
/** px */
stroke?: number;
/** Accessible label for screen readers */
ariaLabel?: string;
/** Tailwind classes to color the progress (uses stroke-current) */
className?: string;
};


export function PercentRing({
percent,
size = 56,
stroke = 6,
ariaLabel,
className,
}: PercentRingProps) {
const p = Math.max(0, Math.min(100, percent));
const r = (size - stroke) / 2;
const c = 2 * Math.PI * r;
const dash = (p / 100) * c;
const dashArray = `${dash} ${c - dash}`;


return (
<svg
role="img"
aria-label={ariaLabel ?? `${p}%`}
width={size}
height={size}
viewBox={`0 0 ${size} ${size}`}
className="shrink-0"
>
{/* track */}
<circle
cx={size / 2}
cy={size / 2}
r={r}
strokeWidth={stroke}
className="stroke-muted-foreground/15 dark:stroke-white/15 fill-none"
/>
{/* progress */}
<circle
cx={size / 2}
cy={size / 2}
r={r}
strokeWidth={stroke}
strokeLinecap="round"
className={`fill-none rotate-[-90deg] origin-center ${className ?? "text-primary"}`}
style={{ stroke: "currentColor", strokeDasharray: dashArray }}
/>
<text
x="50%"
y="50%"
dominantBaseline="middle"
textAnchor="middle"
className="text-[10px] font-semibold fill-foreground"
>
{p}%
</text>
</svg>
);
}