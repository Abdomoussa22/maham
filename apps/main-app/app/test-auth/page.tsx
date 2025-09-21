"use client";

import { useAuthStore } from "@maham/api";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function TestAuthPage() {
  const { state } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    console.log("Auth state:", state);
  }, [state]);

  if (!state.token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Not Authenticated</h1>
          <p className="mb-4">You need to login first.</p>
          <button
            onClick={() => router.push("/login")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4 text-green-600">✅ Authentication Working!</h1>
        <div className="text-left bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Auth State:</h3>
          <pre className="text-sm">
            {JSON.stringify(
              {
                hasToken: !!state.token,
                isAuthenticated: state.isAuthenticated,
                isLoading: state.isLoading,
                userInfo: state.userInfo ? {
                  userId: state.userInfo.userId,
                  userName: state.userInfo.userName,
                  roles: state.userInfo.roles
                } : null
              },
              null,
              2
            )}
          </pre>
        </div>
        <div className="mt-4 space-x-2">
          <button
            onClick={() => router.push("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go to Home
          </button>
          <button
            onClick={() => router.push("/login")}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    </div>
  );
}