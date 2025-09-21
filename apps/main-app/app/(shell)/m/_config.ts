// سجلّ التطبيقات والمنافذ (غَيّر المنافذ حسب التطبيق )
export const MICRO_APPS = {
  auth: { origin: process.env.NEXT_PUBLIC_AUTH_ORIGIN ?? "http://127.0.0.1:3010" },
  dashboard: {origin: process.env.NEXT_PUBLIC_DASHBOARD_ORIGIN ?? "http://127.0.0.1:3001",},
  hr: { origin: process.env.NEXT_PUBLIC_HR_ORIGIN ?? "http://127.0.0.1:3002" },
  executiveDashboard: { origin: process.env.NEXT_PUBLIC_EXECUTIVE_DASHBOARD_ORIGIN ?? "http://127.0.0.1:3004" },
  boulevard: { origin: process.env.NEXT_PUBLIC_BOULEVARD_ORIGIN ?? "http://127.0.0.1:3005" },
  // زوّد غيرهم بحرية
} as const;

export type MicroAppKey = keyof typeof MICRO_APPS;
