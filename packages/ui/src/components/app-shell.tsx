"use client";
import * as React from "react";
import Navbar from "./navbar";
import { Sidebar } from "./sidebar/sidebar";
import type { NavItem } from "../lib/types";
import { cn } from "../lib/utils";
import { MobileSidebar } from "./sidebar/mobile-sidebar";
export function AppShell({
  nav,
  children,
  user,
  onSignIn,
  onSignOut,
}: {
  nav: NavItem[];
  children: React.ReactNode;
  user?: {
    name: string;
    email?: string;
    imageUrl?: string;
    isAuthenticated?: boolean;
  };
  onSignIn?: () => void;
  onSignOut?: () => void;
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  return (
    <div className={cn("app-shell flex min-h-svh bg-background")}>
      <Sidebar nav={nav} />
      <div className="app-main flex min-h-svh w-full flex-1 flex-col">
        <Navbar
          user={user}
          onSignIn={onSignIn}
          onSignOut={onSignOut}
          onOpenMobile={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4">{children}</main>
      </div>
         <MobileSidebar nav={nav} open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </div>
  );
}
