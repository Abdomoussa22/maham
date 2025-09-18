import React from "react";
import { Button, DashboardHero } from "@maham/ui";
import DashboardSection from "./(sections)/DashboardSection";
import TopStats from "components/TopStats";
import { Activity } from "lucide-react";
import StorageSection from "components/StorageSection";
export default function Page() {
  return (
    <main className="p-4 sm:p-6">
      {/* hero */}
      <div className="hero mb-8">
        <DashboardHero
          title={<>Dashboard</>}
          subtitle={
            <>
              <span className="text-primary font-medium">Overview</span> of your
              Overview of your key metrics and activities.
            </>
          }
          icon={<Activity className="h-5 w-5" />}
        />
      </div>
      {/* cards */}
      <div className="cards">
      <TopStats />
      {/* charts */}
      <div className="charts mt-8">
        <StorageSection />
      </div>
      </div>
    </main>
  );
}
