// import React from "react";
// import { Button, DashboardHero } from "@maham/ui";
// import PageTemplate from "../../../packages/ui/src/components/page-template";
// import { Tabs } from "../../../packages/ui/src/components/tabs";
// import { FaHome, FaUser, FaCog, FaTasks } from "react-icons/fa";
// import Sessions from "./management/sessions";
// import { Users2 } from "lucide-react";

// export default function Page() {
//   const tabs = [
//     {
//       label: "ادارة البوليفارد",
//       icon: <FaHome />,
//       subTabs: [
//         { label: "المواسم", content: <Sessions /> },
//         { label: "ادارة المناطق", content: <div>ادارة المناطق</div> },
//         { label: "ادارة المحلات", content: <div>ادارة المحلات</div> },
//         { label: "مدير العرض العام", content: <div>مدير العرض العام</div> },
//       ],
//       content: <div>ادارة البوليفارد</div>, // محتوى افتراضي إذا لم تختار فرعية
//     },
//     {
//       label: "تسويق البوليفارد",
//       icon: <FaUser />,
//       subTabs: [
//         {
//           label: "التحليلات والتقارير",
//           content: <div>التحليلات والتقارير</div>,
//         },
//         {
//           label: "ادارة العملاء المحتملين",
//           content: <div>ادارة العملاء المحتملين</div>,
//         },
//         {
//           label: "تتبع مصادر العملاء المحتملين",
//           content: <div>تتبع مصادر العملاء المحتملين</div>,
//         },
//         { label: "ادارة العملاء", content: <div>ادارة العملاء</div> },
//         {
//           label: "الامتثال والمستندات",
//           content: <div>الامتثال والمستندات</div>,
//         },
//         { label: "اداء الفريق", content: <div>اداء الفريق</div> },
//         { label: "جدولة الاجتماعات", content: <div>جدولة الاجتماعات</div> },
//       ],
//       content: <div>تسويق البوليفارد</div>,
//     },
//     {
//       label: "القسم القانوني",
//       icon: <FaCog />,
//       subTabs: [
//         { label: "عقود الايجار", content: <div>عقود الايجار</div> },
//         { label: "ملفات الشركاء", content: <div>ملفات الشركاء</div> },
//         { label: "عقود الشركاء", content: <div>عقود الشركاء</div> },
//         { label: "مدير العرض العام", content: <div>مدير العرض العام</div> },
//       ],
//       content: <div>القسم القانوني</div>,
//     },
//     {
//       label: "عمليات البوليفارد",
//       icon: <FaTasks />,
//       subTabs: [
//         { label: "تخطيط العمليات", content: <div>تخطيط العمليات</div> },
//         { label: "ادارة المهام", content: <div>ادارة المهام</div> },
//         { label: "ادارة المراحل", content: <div>ادارة المراحل</div> },
//       ],
//       content: <div>عمليات البوليفارد</div>,
//     },
//   ];
//   return (
//     <main className="p-4 sm:p-6">
//       {/* hero */}
//       <div className="hero mb-8">
//         <DashboardHero
//           title={<>Boulevard Management</>}
//           subtitle={
//             <>
//               <span>
//                 {" "}
//                 Comprehensive management system for Boulevard operations and
//                 services.
//               </span>
//             </>
//           }
//           icon={
//             <Users2 className="h-4 w-4 bg-transparent text-primary-foreground" />
//           }
//         />
//       </div>
//       <div className="w-full  mx-auto ">
//         <Tabs tabs={tabs} defaultIndex={0} />
//       </div>
//     </main>
//   );
// }

import * as React from "react";
import PageHeader from "../components/PageHeader";
import Sessions from "./management/sessions";
import { TabsPro, TabItem } from "@maham/ui";
import { Home, UserCog, Settings2, LayoutList } from "lucide-react";

export default function Page() {
  const tabs: TabItem[] = [
    {
      label: "Boulevard Renting",
      icon: <Home className="h-4 w-4" />,
      subTabs: [
        { label: "Sessions", content: <Sessions /> },
        {
          label: "Zone Management",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Zone Management{" "}
            </div>
          ),
        },
        {
          label: "Shope Management",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Shope Management{" "}
            </div>
          ),
        },
        {
          label: "Public Showcase Manager",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Public Showcase Manager{" "}
            </div>
          ),
        },
      ],
      mainTitle: "Boulevard Renting",
      subTitle: "Comprehensive space rental management for zones and shops.",
      content: <div />,
    },
    {label: "Boulevard Markting",
      icon: <LayoutList className="h-4 w-4" />,
      subTabs: [
        {
          label: "Analytics & Reports",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Analytics & Reports
            </div>
          ),
        },
        {
          label: "Lead Management",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Lead Management
            </div>
          ),
        },
        {
          label: "Lead Source Tracking",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Lead Source Tracking
            </div>
          ),
        },
        {
          label: "Lead Management",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Lead Management
            </div>
          ),
        },
        {
          label: "customer Management",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              customer Management
            </div>
          ),
        },
        {
          label: "Compliance & Documents",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Compliance & Documents
            </div>
          ),
        },
        {
          label: "Team Performance",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Team Performance
            </div>
          ),
        },
        {
          label: "Meeting schdul",
          content: (
            <div className="rounded-2xl border bg-card p-4">Meeting schdul</div>
          ),
        },
      ],
      mainTitle: "Boulevard Marketing",
      subTitle:
        "Comprehensive marketing management for lead generation and client engagement.",
      content: <div />,
    },
    { label: "Legal Department",
      icon: <UserCog className="h-4 w-4" />,
      subTabs: [
        {
          label: "Rental Agreements",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Rental Agreements
            </div>
          ),
        },
        {
          label: "Partner Files",
          content: (
            <div className="rounded-2xl border bg-card p-4">
             Partner Files
            </div>
          ),
        },
        {
          label: "Partner Contracts",
          content: (
            <div className="rounded-2xl border bg-card p-4">
             Partner Contracts
            </div>
          ),
        },
        {
          label: "Public Showcase Manager",
          content: (
            <div className="rounded-2xl border bg-card p-4">
             Public Showcase Manager
            </div>
          ),
        },
      ],
      mainTitle: "Boulevard Renting",
      subTitle: "Comprehensive space rental management for zones and shops.",
      content: <div />,
    },
    { label: "Boulevard Operations",
      icon: <Settings2 className="h-4 w-4" />,
      subTabs: [
        {
          label: "Operations Planning",
          content: (
            <div className="rounded-2xl border bg-card p-4">
              Operations Planning
            </div>
          ),
        },
        {
          label: "Task Management",
          content: (
            <div className="rounded-2xl border bg-card p-4">
             Task Management
            </div>
          ),
        },
        {
          label: "Stage Management",
          content: (
            <div className="rounded-2xl border bg-card p-4">
            Stage Management
            </div>
          ),
        },
      ],
      mainTitle: "Boulevard Operations",
      subTitle: "Comprehensive operations management for planning, tasks, and stages.",
      content: <div />
    },

  ];

  return (
    <main className="p-4 sm:p-6 space-y-6">
      <PageHeader />
      <div className="mx-auto w-full max-w-screen-2xl">
        <TabsPro tabs={tabs} />
      </div>
    </main>
  );
}
