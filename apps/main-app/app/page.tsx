"use client";

import { Button } from "@maham/ui";
import Link from "next/link";
import React, { useEffect } from "react";
import { useAuthStore } from "@maham/api";
import { useRouter } from "next/navigation";

const Dashboard = () => {
  const { state, logout, getInfo } = useAuthStore();
  const router = useRouter();

  // Handle authentication and user info fetching
  useEffect(() => {
    // Wait a moment for the auth state to initialize from localStorage
    const timer = setTimeout(() => {
      if (!state.token) {
        // No token, redirect to login
        router.push("/login");
        return;
      }

      // If we have a token but no user info, fetch it
      if (state.token && !state.userInfo && !state.isLoading) {
        getInfo().catch(() => {
          // If fetching user info fails, redirect to login
          router.push("/login");
        });
      }
    }, 100); // Small delay to allow state initialization

    return () => clearTimeout(timer);
  }, [state.token, state.userInfo, state.isLoading, router, getInfo]);

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
      // Even if logout fails, redirect to login
      router.push("/login");
    }
  };

  // Show loading while checking authentication
  if (state.isLoading || (state.token && !state.userInfo)) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show loading if no token (while redirecting)
  if (!state.token) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-4 p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome, {state.userInfo?.nickName || state.userInfo?.userName || "User"}!
        </h1>
        <p className="text-gray-600">You are successfully logged in.</p>
      </div>

      <div className="flex gap-4 mb-8">
        <Link href="/m/dashboard">
          <Button>Go to Dashboard</Button>
        </Link>
        <Link href="/profile">
          <Button variant="outline">Profile</Button>
        </Link>
      </div>

      <div className="flex gap-4">
        <Button onClick={handleLogout} variant="destructive">
          Logout
        </Button>
      </div>

      {state.userInfo && (
        <div className="mt-8 p-4 bg-gray-50 rounded-lg max-w-md">
          <h3 className="font-semibold mb-2">User Information:</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p><strong>User ID:</strong> {state.userInfo.userId}</p>
            <p><strong>Username:</strong> {state.userInfo.userName}</p>
            <p><strong>Roles:</strong> {state.userInfo.roles?.join(", ")}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
