"use client";
import * as React from "react";
import { motion } from "framer-motion";


export type TabItem = {
label: string;
icon?: React.ReactNode;
content: React.ReactNode;
subTabs?: TabItem[];
mainTitle?: string; // عنوان رئيسي عند وجود subTabs
subTitle?: string; // عنوان فرعي عند وجود subTabs
};
export type TabsProProps = {
tabs: TabItem[];
defaultIndex?: number;
className?: string;
/** يجعل شريط التابات لاصقًا أثناء التمرير */
sticky?: boolean;
/** اجعل الشريط أفقي قابل للتمرير على الشاشات الصغيرة */
scrollableOnMobile?: boolean;
};


function cn(...xs: (string | false | null | undefined)[]) {
return xs.filter(Boolean).join(" ");
}
export function TabsPro({
tabs,
defaultIndex = 0,
className,
sticky = true,
scrollableOnMobile = true,
}: TabsProProps) {
const [active, setActive] = React.useState(defaultIndex);
const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
const listRef = React.useRef<HTMLDivElement | null>(null);


// scroll active tab into view on small screens
React.useEffect(() => {
const el = refs.current[active];
if (el && listRef.current) {
const parent = listRef.current;
const left = el.offsetLeft - parent.clientWidth / 2 + el.clientWidth / 2;
parent.scrollTo({ left, behavior: "smooth" });
}
}, [active]);


// keyboard navigation
const onKeyDown = (e: React.KeyboardEvent) => {
if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
e.preventDefault();
const dir = e.key === "ArrowRight" ? 1 : -1;
setActive((i) => (i + dir + tabs.length) % tabs.length);
}
};
return (
<div className={cn("w-full", className)}>
<div
className={cn(
"z-10",
sticky && "sticky top-0 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60",
"rounded-2xl border shadow-sm"
)}
>
<div
ref={listRef}
className={cn(
"relative flex gap-1 p-1",
scrollableOnMobile && "overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
)}
role="tablist"
aria-label="تبويبات رئيسية"
onKeyDown={onKeyDown}
>
{tabs.map((t, i) => {
const selected = i === active;
return (
<button
key={Math.random()}
ref={(el) => {
  refs.current[i] = el;
}}
role="tab"
aria-selected={selected}
aria-controls={`tab-panel-${i}`}
className={cn("relative whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium",
"text-muted-foreground hover:text-foreground",
selected && "text-foreground"
)}
onClick={() => setActive(i)}
>
<span className="inline-flex items-center gap-2">
{t.icon && <span className="text-lg">{t.icon}</span>}
{t.label}
</span>
{selected && (
<motion.span
layoutId="tabspro-underline"
className="absolute left-0 right-0 -bottom-1 h-[2px] rounded bg-primary"
/>
)}
</button>
);
})}
</div>
</div>
{/* content */}
{tabs.map((t, i) => (
<div
key={Math.random()}
id={`tab-panel-${i}`}
role="tabpanel"
hidden={active !== i}
className="mt-4"
>
{t.subTabs ? (
<div className="space-y-4">
{(t.mainTitle || t.subTitle) && (
<div>
{t.mainTitle && (
<h2 className="text-xl font-semibold tracking-tight">{t.mainTitle}</h2>
)}
{t.subTitle && (
<p className="text-sm text-muted-foreground mt-1">{t.subTitle}</p>
)}
</div>
)}
<TabsPro tabs={t.subTabs} sticky={false} />
</div>
) : (
t.content
)}
</div>
))}
</div>
);
}