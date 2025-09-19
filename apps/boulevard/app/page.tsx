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
import Sessions from "./management/sessions";
import { TabsPro, TabItem } from "@maham/ui";
import { Home, UserCog, Settings2, LayoutList } from "lucide-react";
import ZoneManagement from "./components/ZoneManagement";
import ShopManagement from "./components/ShopManagement";
import PublicShowcaseManager from "./components/PublicShowcaseManager";
import AnalyticsReports from "./components/AnalyticsReports";
import LeadManagement from "./components/LeadManagement";
import LeadSourceTracking from "./components/LeadSourceTracking";
import CustomerManagement from "./components/CustomerManagement";
import ComplianceDocuments from "./components/ComplianceDocuments";
import TeamPerformance from "./components/TeamPerformance";
import MeetingSchedule from "./components/MeetingSchedule";
import RentalAgreements from "./components/RentalAgreements";
import PartnerFiles from "./components/PartnerFiles";
import PartnerContracts from "./components/PartnerContracts";
import OperationsPlanning from "./components/OperationsPlanning";
import TaskManagement from "./components/TaskManagement";
import StageManagement from "./components/StageManagement";

export default function Page() {
  const tabs: TabItem[] = [
    {
      label: "Boulevard Renting",
      icon: <Home className="h-4 w-4" />,
      subTabs: [
        { label: "Sessions", content: <Sessions /> },
        {
          label: "Zone Management",
          content: <ZoneManagement />,
        },
        {
          label: "Shop Management",
          content: <ShopManagement />,
        },
        {
          label: "Public Showcase Manager",
          content: <PublicShowcaseManager />,
        },
      ],
      mainTitle: "Boulevard Renting",
      subTitle: "Comprehensive space rental management for zones and shops.",
      content: <div />,
    },
    {label: "Boulevard Marketing",
      icon: <LayoutList className="h-4 w-4" />,
      subTabs: [
        {
          label: "Analytics & Reports",
          content: <AnalyticsReports />,
        },
        {
          label: "Lead Management",
          content: <LeadManagement />,
        },
        {
          label: "Lead Source Tracking",
          content: <LeadSourceTracking />,
        },
        {
          label: "Customer Management",
          content: <CustomerManagement />,
        },
        {
          label: "Compliance & Documents",
          content: <ComplianceDocuments />,
        },
        {
          label: "Team Performance",
          content: <TeamPerformance />,
        },
        {
          label: "Meeting Schedule",
          content: <MeetingSchedule />,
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
          content: <RentalAgreements />,
        },
        {
          label: "Partner Files",
          content: <PartnerFiles />,
        },
        {
          label: "Partner Contracts",
          content: <PartnerContracts />,
        },
        {
          label: "Legal Compliance",
          content: <ComplianceDocuments />,
        },
      ],
      mainTitle: "Legal Department",
      subTitle: "Manage legal contracts, partner relationships, and compliance requirements.",
      content: <div />,
    },
    { label: "Boulevard Operations",
      icon: <Settings2 className="h-4 w-4" />,
      subTabs: [
        {
          label: "Operations Planning",
          content: <OperationsPlanning />,
        },
        {
          label: "Task Management",
          content: <TaskManagement />,
        },
        {
          label: "Stage Management",
          content: <StageManagement />,
        },
      ],
      mainTitle: "Boulevard Operations",
      subTitle: "Comprehensive operations management for planning, tasks, and stages.",
      content: <div />
    },

  ];

  return (
    <main className="p-4 sm:p-6 space-y-6">
      <div className="border-b pb-6 mb-6">
        <h1 className="text-3xl font-bold">Boulevard Management System</h1>
        <p className="text-muted-foreground mt-2">
          Comprehensive management platform for Boulevard operations, marketing, legal, and administrative functions.
        </p>
      </div>
      <div className="mx-auto w-full max-w-screen-2xl">
        <TabsPro tabs={tabs} />
      </div>
    </main>
  );
}
