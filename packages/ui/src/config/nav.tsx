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
type RawNav = {
  section: string;
  title: string;
  app: string;
  icon: IconType;
  children?: { title: string; href: string; badge?: string | number }[];
};

const data: RawNav[] = [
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
  // Business Modules
  { section: "Business", title: "Finance", app: "finance", icon: Scale as IconType },
  { section: "Business", title: "Marketing", app: "marketing", icon: Megaphone as IconType },
  { section: "Business", title: "Sales", app: "sales", icon: ShoppingCart as IconType },
  { section: "Business", title: "Client Management", app: "clientsVendors", icon: Users as IconType },
  { section: "Business", title: "Events Management", app: "events", icon: FileText as IconType },
  { section: "Business", title: "Support", app: "support", icon: Headphones as IconType },
  { section: "Business", title: "Vendors & Logistics", app: "clientsVendors", icon: Truck as IconType },
  { section: "Business", title: "Operation Management", app: "operations", icon: Briefcase as IconType },
  { section: "Business", title: "Contracts & Rentals", app: "contracts", icon: FileSignature as IconType },
  { section: "Business", title: "Reports & Analytics", app: "analytics", icon: BarChart2 as IconType },
  { section: "Business", title: "Visitors Ticketing", app: "visitors", icon: Landmark as IconType },
  { section: "Business", title: "Team Performance", app: "teamPerformance", icon: Users as IconType },
  { section: "Business", title: "Integration Hub", app: "integrationHub", icon: Lightbulb as IconType },
  { section: "Business", title: "Crisis & Emergency", app: "crisis", icon: AlertTriangle as IconType },
  { section: "Business", title: "Settings", app: "settings", icon: Settings as IconType },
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
