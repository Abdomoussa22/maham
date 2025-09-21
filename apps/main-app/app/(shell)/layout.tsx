import type { ReactNode } from "react";
import { AppShell, cn, defaultNav } from "@maham/ui"; // ← عدّل الاسم لو مختلف
export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell nav={defaultNav} >
      {children}
    </AppShell>
  );
}
