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
    {
      label: "Boulevard Markting",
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
    {
      label: "Legal Department",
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
            <div className="rounded-2xl border bg-card p-4">Partner Files</div>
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
    {
      label: "Boulevard Operations",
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
