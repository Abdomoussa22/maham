// "use client";
// import * as React from "react";


// export type DonutRingProps = {
// percent: number; // 0-100
// size?: number; // px
// stroke?: number; // px
// className?: string; // color via text-*
// children?: React.ReactNode; // centered overlay content
// trackClassName?: string;
// };

// export function DonutRing({ percent, size = 160, stroke = 12, className, children, trackClassName }: DonutRingProps) {
// const p = Math.max(0, Math.min(100, percent));
// const r = (size - stroke) / 2;
// const c = 2 * Math.PI * r;
// const dash = (p / 100) * c;
// const dashArray = `${dash} ${c - dash}`;


// return (
// <div className="relative" style={{ width: size, height: size }}>
// <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
// <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} className={trackClassName ?? "stroke-muted-foreground/15 dark:stroke-white/15 fill-none"} />
// <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} strokeLinecap="round" className={`fill-none rotate-[-90deg] origin-center ${className ?? "text-primary"}`} style={{ stroke: "currentColor", strokeDasharray: dashArray }} />
// </svg>
// <div className="absolute inset-0 grid place-items-center pointer-events-none select-none">
// {children}
// </div>
// </div>
// );
// }

"use client";
import * as React from "react";


export type DonutRingProps = {
percent: number; // 0-100
size?: number; // px
stroke?: number; // px
className?: string; // color via text-*
children?: React.ReactNode; // centered overlay content
trackClassName?: string;
/** Optional explicit track color (CSS color) */
trackColor?: string;
};


export function DonutRing({ percent, size = 168, stroke = 14, className, children, trackClassName, trackColor }: DonutRingProps) {
const p = Math.max(0, Math.min(100, percent));
const r = (size - stroke) / 2;
const c = 2 * Math.PI * r;
const dash = (p / 100) * c;
const dashArray = `${dash} ${c - dash}`;


return (
<div className="relative" style={{ width: size, height: size }}>
<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
<circle
cx={size / 2}
cy={size / 2}
r={r}
strokeWidth={stroke}
className={trackClassName ?? "fill-none"}
style={{ stroke: trackColor ?? "rgba(59,130,246,0.20)" }}
/>
<circle
cx={size / 2}
cy={size / 2}
r={r}
strokeWidth={stroke}
strokeLinecap="round"
className={`fill-none rotate-[-90deg] origin-center ${className ?? "text-blue-600"}`}
style={{ stroke: "currentColor", strokeDasharray: dashArray }}
/>
</svg>
<div className="absolute inset-0 grid place-items-center pointer-events-none select-none">
{children}
</div>
</div>
);
}