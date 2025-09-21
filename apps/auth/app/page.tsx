"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthHomePage() {
  // const router = useRouter();

  // useEffect(() => {
  //   // Redirect to login page by default
  //   router.push("/login");
  // }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
        <p className="text-sm text-gray-600">Redirecting to login...</p>
      </div>
    </div>
  );
}
