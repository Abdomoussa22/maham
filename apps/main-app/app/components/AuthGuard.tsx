"use client";

import { useAuthStore } from "@maham/api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function AuthGuard({ children, fallback }: AuthGuardProps) {
  const { state, getInfo } = useAuthStore();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // If no token, redirect to login
        if (!state.token) {
          // router.push("/login");
          return;
        }

        // If we have a token but no user info, fetch it
        if (state.token && !state.userInfo && !state.isLoading) {
          await getInfo();
        }

        setIsChecking(false);
      } catch (error) {
        console.error("Auth check failed:", error);
        router.push("/login");
      }
    };

    // const timer = setTimeout(checkAuth, 100);
    // return () => clearTimeout(timer);
  }, [state.token, state.userInfo, state.isLoading, router, getInfo]);

  // Show loading while checking authentication
  if (isChecking || state.isLoading || (state.token && !state.userInfo)) {
    return (
      fallback || (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Authenticating...</p>
          </div>
        </div>
      )
    );
  }

  // If not authenticated, don't render children
  if (!state.token || !state.userInfo) {
    return null;
  }

  // User is authenticated, render children
  return <>{children}</>;
}