"use client";

import { Button } from "@maham/ui";
import Link from "next/link";
import React from "react";
import { withAuth, useAuthStore } from "@maham/api";

const Dashboard = () => {
  const { state, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-4 p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome, {state.userInfo?.nickName || state.userInfo?.userName}!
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

      <div className="mt-8 p-4 bg-gray-50 rounded-lg max-w-md">
        <h3 className="font-semibold mb-2">User Information:</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>User ID:</strong> {state.userInfo?.userId}</p>
          <p><strong>Username:</strong> {state.userInfo?.userName}</p>
          <p><strong>Roles:</strong> {state.userInfo?.roles?.join(", ")}</p>
        </div>
      </div>
    </div>
  );
};

export default withAuth(Dashboard);
