<<<<<<< Updated upstream
"use client";
import {
  FolderKanban,
  CalendarDays,
  Users,
  FileText,
  BarChart3,
  Settings,
  LayoutDashboard,
} from "lucide-react";
import type { IconType, NavItem } from "../lib/types";

export const defaultNav: NavItem[] = [
  {
    section: "Overview",
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard as IconType,
    
  },
    {
    section: "Overview",
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard as IconType,
    
  },
    {
    section: "Overview",
    title: "test",
    href: "/dashboard",
    icon: LayoutDashboard as IconType,
    
  },
  {
    section: "Project",
    title: "Project",
    href: "/project",
    icon: FolderKanban as IconType,
    children: [
      {
        title: "Kanban Board",
        href: "/project/kanban",
        icon: FolderKanban as IconType,
      },
      {
        title: "Tasks",
        href: "/project/tasks",
        icon: FileText as IconType,
        badge: 12,
      },
      {
        title: "Calendar",
        href: "/project/calendar",
        icon: CalendarDays as IconType,
      },
      {
        title: "Team",
        href: "/project/team",
        icon: Users as IconType,
        badge: 5,
      },
      {
        title: "Reports",
        href: "/project/reports",
        icon: BarChart3 as IconType,
      },
      {
        title: "Settings",
        href: "/project/settings",
        icon: Settings as IconType,
      },
    ],
  },
];
=======
// "use client";

// import {
//   FolderKanban,
//   CalendarDays,
//   Users,
//   FileText,
//   BarChart3,
//   Settings as SettingsIcon,
//   LayoutDashboard,
// } from "lucide-react";
// import type { IconType, NavItem } from "../lib/types";

// /** شكل داتا بسيط تقدر تستبدله لاحقًا بـ API */
// type DataNavItem = {
//   section?: string;
//   title: string;
//   href: string;
//   icon?: IconType;
//   badge?: number | string;
//   children?: DataNavItem[];
// };

// const data: DataNavItem[] = [
//   {
//     section: "Overview",
//     title: "Dashboard",
//     href: "/dashboard",
//     icon: LayoutDashboard as IconType,
//   },
//   {
//     section: "Overview",
//     title: "HR",
//     href: "/hr",
//     icon: LayoutDashboard as IconType,
//   },
//   {
//     section: "Overview",
//     title: "test",
//     href: "/test",
//     icon: LayoutDashboard as IconType,
//   },
//   {
//     section: "Project",
//     title: "Project",
//     href: "/project",
//     icon: FolderKanban as IconType,
//     children: [
//       {
//         title: "Kanban Board",
//         href: "/project/kanban",
//         icon: FolderKanban as IconType,
//       },
//       {
//         title: "Tasks",
//         href: "/project/tasks",
//         icon: FileText as IconType,
//         badge: 12,
//       },
//       {
//         title: "Calendar",
//         href: "/project/calendar",
//         icon: CalendarDays as IconType,
//       },
//       {
//         title: "Team",
//         href: "/project/team",
//         icon: Users as IconType,
//         badge: 5,
//       },
//       {
//         title: "Reports",
//         href: "/project/reports",
//         icon: BarChart3 as IconType,
//       },
//       {
//         title: "Settings",
//         href: "/project/settings",
//         icon: SettingsIcon as IconType,
//       },
//     ],
//   },
// ];

// /** محوّل من شكل الداتا إلى NavItem (Recursive) */
// function toNavItem(d: DataNavItem): NavItem {
//   return {
//     section: d.section,
//     title: d.title,
//     href: d.href,
//     icon: d.icon,
//     badge: d.badge,
//     children: d.children?.map(toNavItem),
//   };
// }

// /** ده اللي بتستعمله في <AppShell nav={defaultNav} /> */
// export const defaultNav: NavItem[] = data.map(toNavItem);
"use client";
import { LayoutDashboard, FolderKanban } from "lucide-react";
import type { IconType, NavItem } from "../lib/types";

// لو عندك data جاية من API؛ اعمل map بنفس الطريقة وبدّل href → /m/<app>
const data = [
  { section: "Overview", title: "Dashboard", app: "dashboard", icon: LayoutDashboard as IconType },
  { section: "Overview", title: "HR",        app: "hr",        icon: LayoutDashboard as IconType },
  { section: "Project",  title: "Project",   app: "hr",        icon: FolderKanban as IconType, children: [
    { title: "Kanban Board", href: "/project/kanban" },
    { title: "Tasks",        href: "/project/tasks",  badge: 12 },
  ]},
];

export const defaultNav: NavItem[] = data.map((d) => ({
  section: d.section,
  title: d.title,
  href: `/m/${d.app}${d.children ? "" : ""}`, // القسم الرئيسي يفتح التطبيق
  icon: d.icon,
  children: d.children?.map((c) => ({
    title: c.title,
    href: `/m/${d.app}${c.href}`,              // الروابط الفرعية داخل نفس التطبيق
    badge: c.badge,
  })),
}));
>>>>>>> Stashed changes
