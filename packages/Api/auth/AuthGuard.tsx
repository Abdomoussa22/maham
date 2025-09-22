"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "./store";

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  fallback = <div>Loading...</div>
}) => {
  const { state } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // If no token, redirect to login
    if (!state.token && !state.isLoading) {
      // router.push("/login");
      return;
    }

    // If token exists but no user info, try to get user info
    if (state.token && !state.userInfo && !state.isLoading) {
      // This will be handled by the component that needs user info
    }
  }, [state.token, state.userInfo, state.isLoading, router]);

  // Show loading while checking auth status
  if (state.isLoading) {
    return <>{fallback}</>;
  }

  // Show loading if we have token but no user info yet
  if (state.token && !state.userInfo) {
    return <>{fallback}</>;
  }

  // If not authenticated, don't render children (will redirect to login)
  if (!state.isAuthenticated) {
    return <>{fallback}</>;
  }

  // Render children if authenticated
  return <>{children}</>;
};

export default AuthGuard;