"use client";
import * as React from "react";
import Link from "next/link";
import type { NavItem } from "../../lib/types";
import { NavLink } from "./nav-link";

export function Sidebar({ nav }: { nav: NavItem[] }) {
  // نجمع بالعناوين
  const groups = React.useMemo(() => {
    const m = new Map<string, NavItem[]>();
    for (const it of nav) {
      const key = it.section ?? "General";
      const arr = m.get(key) ?? [];
      arr.push(it);
      m.set(key, arr);
    }
    return Array.from(m.entries());
  }, [nav]);

  // نحدّد الـcollapsed تلقائيًا من اختيار الـlayout
  const [collapsed, setCollapsed] = React.useState(false);
  React.useEffect(() => {
    const doc = document.documentElement;
    const calc = () =>
      setCollapsed(doc.getAttribute("data-layout") === "boron");
    calc();
    const obs = new MutationObserver(calc);
    obs.observe(doc, { attributes: true, attributeFilter: ["data-layout"] });
    return () => obs.disconnect();
  }, []);

  return (
    <aside
      data-collapsed={collapsed ? "true" : "false"}
      className={[
        "app-sidebar sticky top-0 hidden h-screen border-r bg-card/60 backdrop-blur lg:block",
        collapsed ? "w-20" : "w-72",
      ].join(" ")}
    >
      {/* رأس الشريط */}
      <div className="flex h-14 items-center px-4">
        <div className="text-base font-semibold">
          <Link href="/m/dashboard">Maham</Link>
        </div>
      </div>

      {/* جسم الروابط */}
      <div className="h-[calc(100vh-56px)] overflow-y-auto px-3 pb-6">
        {groups.map(([section, items]) => (
          <div key={section} className="mb-4 space-y-1">
            {/* عنوان القسم (يختفي بصريًا في الـcollapsed) */}
            <div
              className={[
                "px-2 pt-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground nav-section",
                collapsed ? "opacity-0 pointer-events-none h-0 !p-0" : "",
              ].join(" ")}
            >
              {section}
            </div>

            {items.map((it) => (
              <div className="nav-item" key={it.href}>
                <NavLink item={it} collapsed={collapsed} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}
