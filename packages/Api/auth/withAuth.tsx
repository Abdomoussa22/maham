"use client";

import React, { type ComponentType, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "./store";

// Higher-order component for protecting routes
export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>,
  options: {
    redirectTo?: string;
    requireUserInfo?: boolean;
  } = {}
) {
  const {
    redirectTo = "/login",
    requireUserInfo = true
  } = options;

  const AuthenticatedComponent: React.FC<P> = (props) => {
    const { state, getInfo } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
      // If no token, redirect to login
      if (!state.token) {
        router.push(redirectTo);
        return;
      }

      // If token exists but no user info is required, proceed
      if (!requireUserInfo) {
        return;
      }

      // If token exists but no user info, try to get it
      if (state.token && !state.userInfo && !state.isLoading) {
        getInfo().catch(() => {
          // If failed to get user info, redirect to login
          router.push(redirectTo);
        });
      }
    }, [state.token, state.userInfo, state.isLoading, router, getInfo]);

    // Show loading while checking auth status
    if (state.isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      );
    }

    // If not authenticated, don't render the component
    if (!state.isAuthenticated) {
      return null;
    }

    // If user info is required but not available, show loading
    if (requireUserInfo && !state.userInfo) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading user information...</p>
          </div>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };

  AuthenticatedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;

  return AuthenticatedComponent;
}

export default withAuth;