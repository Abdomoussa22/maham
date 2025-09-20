"use client";
import * as React from "react";
import { DashboardHero } from "@maham/ui";
import { Users2 } from "lucide-react";

export default function PageHeader() {
  return (
    <DashboardHero
      title={<span>Boulevard Management</span>}
      subtitle={
        <>
          <span className="font-medium">
            {" "}
            Comprehensive management system for Boulevard operations and
            services.
          </span>
        </>
      }
      icon={<Users2 className="h-5 w-5" />}
    />
  );
}
