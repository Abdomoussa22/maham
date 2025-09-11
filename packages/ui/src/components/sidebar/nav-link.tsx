"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Disclosure } from "@headlessui/react";
import { ChevronDown } from "lucide-react";
import type { NavItem, IconType } from "../../lib/types";
import { cn } from "../../lib/utils";
import { createPortal } from "react-dom";

/* helpers */
function isActive(pathname: string | null, item: NavItem) {
  if (!pathname) return false;
  if (pathname === item.href) return true;
  if (item.children?.some((c) => pathname.startsWith(c.href))) return true;
  return false;
}
function useDocDir(): "ltr" | "rtl" {
  const [dir, setDir] = React.useState<"ltr" | "rtl">("ltr");
  React.useEffect(() => {
    const d = (document.documentElement.getAttribute("dir") as "ltr" | "rtl") || "ltr";
    setDir(d);
    const mo = new MutationObserver(() => {
      const nd = (document.documentElement.getAttribute("dir") as "ltr" | "rtl") || "ltr";
      setDir(nd);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
    return () => mo.disconnect();
  }, []);
  return dir;
}

/* Tooltip عبر Portal على body */
function PortalTooltip({ label, anchorRect, dir }: { label: string; anchorRect: DOMRect; dir: "ltr" | "rtl" }) {
  // نحطّه جنب الأيقونة، يمين في LTR ويسار في RTL
  const top = anchorRect.top + anchorRect.height / 2;
  const x = dir === "rtl" ? anchorRect.left - 8 : anchorRect.right + 8;
  const style: React.CSSProperties =
    dir === "rtl"
      ? { position: "fixed", top, left: x, transform: "translate(-100%, -50%)", zIndex: 60 }
      : { position: "fixed", top, left: x, transform: "translateY(-50%)", zIndex: 60 };

  return createPortal(
    <div
      style={style}
      className={cn(
        "pointer-events-none whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-xs text-popover-foreground shadow",
        "animate-in fade-in-0 zoom-in-95"
      )}
    >
      {label}
    </div>,
    document.body
  );
}

/* عنصر ورقي */
function NavLeaf({ item, collapsed }: { item: NavItem; collapsed?: boolean }) {
  const pathname = usePathname();
  const active = isActive(pathname, item);
  const Icon = item.icon as IconType | undefined;
  const dir = useDocDir();

  // tooltip via portal
  const [hover, setHover] = React.useState(false);
  const [rect, setRect] = React.useState<DOMRect | null>(null);
  const onEnter = (e: React.MouseEvent) => {
    if (!collapsed) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setRect(r);
    setHover(true);
  };
  const onLeave = () => setHover(false);

  return (
    <>
      <Link
        href={item.href}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        className={cn(
          "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
          active
            ? "bg-primary/10 text-primary ring-1 ring-primary/20"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
          collapsed ? "justify-center" : "group"
        )}
      >
        {Icon ? <Icon className="size-4 shrink-0" /> : null}
        {!collapsed && <span className="truncate">{item.title}</span>}
        {!collapsed && item.badge ? (
          <span className="ml-auto rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground/90">
            {item.badge}
          </span>
        ) : null}
      </Link>

      {collapsed && hover && rect ? (
        <PortalTooltip label={item.title} anchorRect={rect} dir={dir} />
      ) : null}
    </>
  );
}

/* مجموعة (قسم Overlay + تحته صفحات) */
function NavGroup({ item, collapsed }: { item: NavItem; collapsed?: boolean }) {
  const pathname = usePathname();
  const openByDefault = isActive(pathname, item);
  const Icon = item.icon as IconType | undefined;
  const dir = useDocDir();

  const [hover, setHover] = React.useState(false);
  const [rect, setRect] = React.useState<DOMRect | null>(null);
  const onEnter = (e: React.MouseEvent) => {
    if (!collapsed) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setRect(r);
    setHover(true);
  };
  const onLeave = () => setHover(false);

  return (
    <>
      <Disclosure defaultOpen={openByDefault}>
        {({ open }) => (
          <div className="space-y-1">
            <Disclosure.Button
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
              className={cn(
                "relative w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                "text-muted-foreground hover:bg-muted hover:text-foreground",
                collapsed ? "justify-center" : ""
              )}
            >
              {Icon ? <Icon className="size-4 shrink-0" /> : null}
              {!collapsed && (
                <>
                  <span className="flex-1 truncate text-left">{item.title}</span>
                  <ChevronDown className={cn("size-4 transition", open && "rotate-180")} />
                </>
              )}
            </Disclosure.Button>

            <Disclosure.Panel>
              <div className={cn("mt-1 space-y-1 border-l border-border pl-5", collapsed && "hidden")}>
                {item.children?.map((child) => (
                  <NavLeaf key={child.href} item={child} collapsed={false} />
                ))}
              </div>
            </Disclosure.Panel>
          </div>
        )}
      </Disclosure>

      {collapsed && hover && rect ? (
        <PortalTooltip label={item.title} anchorRect={rect} dir={dir} />
      ) : null}
    </>
  );
}

export function NavLink({ item, collapsed = false }: { item: NavItem; collapsed?: boolean }) {
  if (item.children?.length) return <NavGroup item={item} collapsed={collapsed} />;
  return <NavLeaf item={item} collapsed={collapsed} />;
}
