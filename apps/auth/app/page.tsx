"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getToken, validateToken, handleLoginSuccess } from "../../../packages/Api/axiosInstance";
// import { getToken, validateToken, handleLoginSuccess } from "@maham/api";

export default function AuthHomePage() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuthAndRedirect = async () => {
      try {
        const token = getToken();

        if (token) {
          // Validate the token
          const { isValid, userInfo } = await validateToken();

          if (isValid) {
            // User is already logged in, redirect to main app
            console.log('[AUTH SERVICE] User already logged in, redirecting to main app');

            // Ensure token is properly set across all services
            if (userInfo) {
              handleLoginSuccess(token, userInfo);
            }

            // Check for return URL from query params
            const urlParams = new URLSearchParams(window.location.search);
            const returnUrl = urlParams.get('returnUrl');

            if (returnUrl) {
              window.location.href = returnUrl;
            } else {
              // Default redirect to main app
              window.location.href = process.env.NEXT_PUBLIC_MAIN_APP_ORIGIN || 'http://127.0.0.1:3000';
            }
            return;
          }
        }

        // No valid token, redirect to login
        router.push("/login");
      } catch (error) {
        console.error('[AUTH SERVICE] Error checking authentication:', error);
        // On error, redirect to login
        router.push("/login");
      } finally {
        setIsChecking(false);
      }
    };

    checkAuthAndRedirect();
  }, [router]);

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
        <p className="text-sm text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}
