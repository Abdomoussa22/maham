"use client";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  BarChart2,
  Settings,
  LogOut,
  Users2,
  Scale,
  Landmark,
  Users,
  Building,
  ChevronDown,
  ChevronUp,
  Megaphone,
  FileSignature,
  Crown,
  AlertTriangle,
  Lightbulb,
  Truck,
  Headphones,
  Shield,
  X,
  ShoppingCart,
  FolderKanban,
  User,
  User2,
} from "lucide-react";
import type { IconType, NavItem } from "../lib/types";

// لو عندك data جاية من API؛ اعمل map بنفس الطريقة وبدّل href → /m/<app>
const data = [
  {
    section: "Overview",
    title: "Dashboard",
    app: "dashboard",
    icon: LayoutDashboard as IconType,
  },
  {
    section: "Overview",
    title: "Executive Dashboard",
    app: "executiveDashboard",
    icon: Crown as IconType,
  },
  {
    section: "Overview",
    title: "HR Management",
    app: "hr",
    icon: Users2 as IconType,
  },
    {
    section: "Overview",
    title: "Boulevard Management",
    app: "boulevard",
    icon: Building as IconType,
  },
  {
    section: "Project",
    title: "Project",
    app: "hr",
    icon: FolderKanban as IconType,
    children: [
      { title: "Kanban Board", href: "/project/kanban" },
      { title: "Tasks", href: "/project/tasks", badge: 12 },
    ],
  },
];

export const defaultNav: NavItem[] = data.map((d) => ({
  section: d.section,
  title: d.title,
  href: `/m/${d.app}${d.children ? "" : ""}`, // القسم الرئيسي يفتح التطبيق
  icon: d.icon,
  children: d.children?.map((c) => ({
    title: c.title,
    href: `/m/${d.app}${c.href}`, // الروابط الفرعية داخل نفس التطبيق
    badge: c.badge,
  })),
}));
