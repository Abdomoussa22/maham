import * as React from "react";
import PageHeader from "./components/PageHeader";
import Sessions from "./components/sessions";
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
import StageManagement from "./components/StageManagement";
import TaskManagement from "./components/TaskManagement";
import OperationsPlanning from "./components/OperationsPlanning";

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
             <ZoneManagement />
          ),
        },
        {
          label: "Shope Management",
          content: (
           <ShopManagement />
          ),
        },
        {
          label: "Public Showcase Manager",
          content: (
            <PublicShowcaseManager />
          ),
        },
      ],
      mainTitle: "Boulevard Renting",
      subTitle: "Comprehensive space rental management for zones and shops.",
      content: <div />,
    },
    {
      label: "Boulevard Markting",
      icon: <LayoutList className="h-4 w-4" />,
      subTabs: [
        {
          label: "Analytics & Reports",
          content: (
           <AnalyticsReports />
          ),
        },
        {
          label: "Lead Management",
          content: (
            <LeadManagement />
          ),
        },
        {
          label: "Lead Source Tracking",
          content: (
            <LeadSourceTracking />
          ),
        },
        {
          label: "Customer Management",
          content: (
          <CustomerManagement />
          ),
        },
        {
          label: "Compliance & Documents",
          content: (
             <ComplianceDocuments />
          ),
        },
        {
          label: "Team Performance",
          content: (
           <TeamPerformance />
          ),
        },
        {
          label: "Meeting Schedule",
          content: (
           <MeetingSchedule />
          ),
        },
      ],
      mainTitle: "Boulevard Marketing",
      subTitle:
        "Comprehensive marketing management for lead generation and client engagement.",
      content: <div />,
    },
    {
      label: "Legal Department",
      icon: <UserCog className="h-4 w-4" />,
      subTabs: [
        {
          label: "Rental Agreements",
          content: (
           <RentalAgreements />
          ),
        },
        {
          label: "Partner Files",
          content: (
            <PartnerFiles />
          ),
        },
        {
          label: "Partner Contracts",
          content: (
           <PartnerContracts />
          ),
        },
        {
          label: "Public Showcase Manager",
          content: (
           <PublicShowcaseManager />
          ),
        },
      ],
      mainTitle: "Boulevard Renting",
      subTitle: "Comprehensive space rental management for zones and shops.",
      content: <div />,
    },
    {
      label: "Boulevard Operations",
      icon: <Settings2 className="h-4 w-4" />,
      subTabs: [
        {
          label: "Operations Planning",
          content: (
          <OperationsPlanning />
          ),
        },
        {
          label: "Task Management",
          content: (
            <TaskManagement />
          ),
        },
        {
          label: "Stage Management",
          content: (
           <StageManagement />
          ),
        },
      ],
      mainTitle: "Boulevard Operations",
      subTitle:
        "Comprehensive operations management for planning, tasks, and stages.",
      content: <div />,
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
