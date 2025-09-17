"use client";
import * as React from "react";
import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
} from "recharts";

export type SeriesDef = {
key: string;
label: string;
color: string; // any CSS color (supports hsl(var(--...)))
};

export type StackedBarCardProps<T extends { name: string }> = {
title: string;
totalValue: string | number;
delta?: number;
deltaLabel?: string;
data: T[];
series: SeriesDef[];
height?: number; // px
yFormatter?: (n: number) => string;
className?: string;
};

function classNames(...xs: (string | false | null | undefined)[]) {
return xs.filter(Boolean).join(" ");
}


function DefaultTooltip({ active, payload, label }: any) {
if (!active || !payload?.length) return null;
return (
<div className="rounded-md border bg-popover text-popover-foreground shadow-sm px-2.5 py-2 text-xs">
<div className="font-medium mb-1">{label}</div>
<div className="space-y-0.5">
{payload.map((p: any) => (
<div key={p.dataKey} className="flex items-center gap-2">
<span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.fill }} />
<span className="grow text-muted-foreground">{p.name}</span>
<span className="font-medium tabular-nums">{p.value.toLocaleString()}</span>
</div>
))}
</div>
</div>
);
}

export function StackedBarCard<T extends { name: string }>(props: StackedBarCardProps<T>) {
const {
title,
totalValue,
delta,
deltaLabel,
data,
series,
height = 320,
yFormatter = (n) => `${n.toLocaleString()}GB`,
className,
} = props;


const isNeg = typeof delta === "number" && delta < 0;
const deltaColor = isNeg ? "text-red-500" : "text-emerald-500";
const deltaSign = typeof delta === "number" && delta > 0 ? "+" : "";


return (
<div className={classNames("rounded-2xl border bg-card text-card-foreground shadow-sm p-4 sm:p-5", className)}>
{/* Header */}
<div className="flex items-start justify-between gap-3">
<div>
<div className="text-xs uppercase tracking-wide text-muted-foreground">{title}</div>
<div className="mt-1 text-3xl font-semibold leading-none tabular-nums">
{typeof totalValue === "string" ? totalValue : totalValue.toLocaleString()}
</div>
<div className="mt-1 text-sm flex items-center gap-2">
{typeof delta === "number" && (
<span className={classNames("font-medium", deltaColor)}>
{deltaSign}
{Math.abs(delta).toFixed(2)}%
</span>
)}
{deltaLabel && <span className="text-muted-foreground">{deltaLabel}</span>}
</div>
</div>


{/* Legend */}
<div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs">
{series.map((s) => (
<div key={s.key} className="inline-flex items-center gap-2">
<span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
<span className="text-muted-foreground">{s.label}</span>
</div>
))}
</div>
</div>
{/* Chart */}
<div className="mt-4 h-[var(--chart-h,320px)]" style={{ ["--chart-h" as any]: `${height}px` }}>
<ResponsiveContainer width="100%" height="100%">
<BarChart data={data} barCategoryGap={18} margin={{ left: 0, right: 8, top: 10, bottom: 0 }}>
<XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "currentColor" }} />
<YAxis tickLine={false} axisLine={false} tickFormatter={yFormatter as any} tick={{ fontSize: 12, fill: "currentColor" }} width={56} />
<Tooltip content={<DefaultTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
{series.map((s) => (
<Bar key={s.key} dataKey={s.key as any} name={s.label} stackId="a" fill={s.color} radius={[4, 4, 0, 0]} />
))}
</BarChart>
</ResponsiveContainer>
</div>
</div>
);
}