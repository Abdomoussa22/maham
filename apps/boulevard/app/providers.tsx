"use client";

import { AuthProvider } from "@maham/api";
import { type ReactNode } from "react";
import ClientOnly from "./components/ClientOnly";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ClientOnly>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ClientOnly>
  );
}