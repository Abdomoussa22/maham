"use client";

import { useEffect, useState, useCallback, useMemo, memo } from "react";
import { useRouter } from "next/navigation";
import { PiArrowRightBold } from "react-icons/pi";
import * as Yup from "yup";
import { generateQrcode, useAuthStore, distributeTokenToAllServices, handleLoginSuccess } from "@maham/api";
import { Button } from "../button";
import { TextBoxFormik } from "../inputs/TextBoxFormik";
import { CheckboxFormik } from "../inputs/checkbox-formik"
import { FormikForm } from "./formik-form";
import Link from "next/link";
import Image from "next/image";

// Memoized Captcha Section Component to prevent unnecessary rerenders
const CaptchaSection = memo(({ captchaImg, loading, onRefresh }: {
  captchaImg: string | null;
  loading: boolean;
  onRefresh: () => void;
}) => (
  <div>
    <div className="flex items-center gap-4 mb-2">
      {captchaImg ? (
        <Image
          src={captchaImg}
          width={100}
          height={60}
          alt="Captcha"
          onClick={onRefresh}
          className="cursor-pointer border rounded-lg"
        />
      ) : (
        <div className="text-sm text-gray-500">
          {loading ? (
            <div className="w-[150px] h-[50px] flex items-center justify-center border rounded-lg bg-gray-100">
              <svg
                className="animate-spin h-6 w-6 text-blue-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            </div>
          ) : (
            <p className="text-sm text-gray-500">Click to reload captcha</p>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={onRefresh}
        className="text-xs text-blue-600 hover:underline"
      >
        Refresh
      </button>
    </div>

    <TextBoxFormik
      name="captcha"
      label=""
      type="text"
      placeholder="Enter captcha text"
    />
  </div>
));

CaptchaSection.displayName = 'CaptchaSection';

interface LoginFormProps {
  returnUrl?: string | null;
}

export default function LoginForm({ returnUrl }: LoginFormProps = {}) {
  const [captchaImg, setCaptchaImg] = useState<string | null>(null);
  const [captchaUuid, setCaptchaUuid] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const { login, getInfo, state } = useAuthStore();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (state.isAuthenticated) {
      router.push("/");
    }
  }, [state.isAuthenticated, router]);

  // Fetch captcha from API - memoized to prevent unnecessary rerenders
  const fetchCaptcha = useCallback(async () => {
    try {
      setLoading(true);

      const data = await generateQrcode();
      setCaptchaImg(`data:image/jpeg;base64,${data.img}`);
      setCaptchaUuid(data.uuid);
    } catch (err) {
      console.error("❌ Error fetching captcha:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCaptcha();
  }, [fetchCaptcha]);

  // Memoize initial values to prevent rerenders
  const initialValues = useMemo(() => ({
    username: "",
    password: "",
    remember: false,
    captcha: "",
  }), []);

  // Memoize validation schema to prevent rerenders
  const validationSchema = useMemo(() => Yup.object({
    username: Yup.string().required("Username is required"),
    password: Yup.string().min(4, "Too short").required("Required"),
    captcha: Yup.string().required("Enter captcha"),
  }), []);

  // Enhanced submit handler with comprehensive token distribution
  const handleSubmit = useCallback(async (values: any, { setSubmitting }: any) => {
    try {
      setLoginError(null);
      setSubmitting(true);

      console.log('[LOGIN FORM] Starting enhanced login process...');

      // Login using the auth store
      await login({
        username: values.username,
        password: values.password,
        code: values.captcha,
        uuid: captchaUuid || "",
      });

      console.log('[LOGIN FORM] ✅ Login successful, fetching user info...');

      // Get user info after successful login
      await getInfo();

      console.log('[LOGIN FORM] ✅ User info fetched, starting token distribution...');

      // Get the token and user info from storage after successful login
      const token = localStorage.getItem('token');
      const userInfoStr = localStorage.getItem('userInfo');
      const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

      if (token) {
        console.log('[LOGIN FORM] 🚀 Distributing token to all microservices...');

        // Use the comprehensive token distribution method
        await distributeTokenToAllServices(token, userInfo);

        console.log('[LOGIN FORM] ✅ Token distribution completed successfully');

        // Use the enhanced login success handler for redirects
        await handleLoginSuccess(token, userInfo);

        console.log('[LOGIN FORM] ✅ Login success handler completed');

        // Redirect logic (will be handled by handleLoginSuccess if needed)
        if (returnUrl) {
          console.log('[LOGIN FORM] Redirecting to return URL:', returnUrl);
          setTimeout(() => {
            window.location.href = returnUrl;
          }, 500);
        } else {
          console.log('[LOGIN FORM] Redirecting to home page');
          setTimeout(() => {
            router.push("/");
          }, 500);
        }
      } else {
        console.warn('[LOGIN FORM] ⚠️ No token found after login');
        setLoginError("Login succeeded but no token was received. Please try again.");
      }

    } catch (error: any) {
      console.error("❌ [LOGIN FORM] Login error:", error);
      setLoginError(error.message || "Login failed. Please try again.");

      // Refresh captcha on error
      fetchCaptcha();
    } finally {
      setSubmitting(false);
    }
  }, [login, getInfo, router, captchaUuid, fetchCaptcha, returnUrl]);

  return (
    <FormikForm
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {/* Error message */}
      {loginError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative mb-4">
          <span className="block sm:inline">{loginError}</span>
        </div>
      )}

      {/* Email */}
      <TextBoxFormik
        name="username"
        label="username"
        type="text"
        placeholder="Admin"
      />
      {/* Password */}
      <TextBoxFormik
        name="password"
        label="Password"
        type="password"
        placeholder="••••••"
      />
      {/* Captcha */}
      <CaptchaSection
        captchaImg={captchaImg}
        loading={loading}
        onRefresh={fetchCaptcha}
      />
      {/* Remember + Forgot */}
      <div className="flex items-center justify-between text-sm">
        <CheckboxFormik
          name="remember"
          className="rounded border-gray-300"
          label="Remember Me"
        />

        <a
          href="/ForgetPassword"
          className="text-blue-600 ms-10 text-nowrap hover:underline"
        >
          Forgot Password?
        </a>
      </div>

      <div className="mt-4 flex justify-center w-full">
        <Button
          type="submit"
          className="flex justify-center items-center"
          variant="default"
          disabled={state.isLoading}
        >
          {state.isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
              Signing in...
            </>
          ) : (
            <>
              Sign in <PiArrowRightBold />
            </>
          )}
        </Button>
      </div>
      {/* Sign up link */}
      <p className="text-sm text-gray-500 text-start mt-3">
        Don’t have an account?{" "}
        <Link
          href="/signup"
          className="text-blue-600 font-medium hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </FormikForm>
  );
}
