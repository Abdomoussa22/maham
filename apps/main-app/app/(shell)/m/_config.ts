// سجلّ التطبيقات والمنافذ (غَيّر المنافذ حسب التطبيق )
export const MICRO_APPS = {
  hr:        { origin: process.env.NEXT_PUBLIC_HR_ORIGIN        ?? "http://127.0.0.1:3002" },
  finance:   { origin: process.env.NEXT_PUBLIC_FINANCE_ORIGIN   ?? "http://127.0.0.1:3001" },
  dashboard: { origin: process.env.NEXT_PUBLIC_DASHBOARD_ORIGIN ?? "http://127.0.0.1:3003" },
  // زوّد غيرهم بحرية
} as const;

export type MicroAppKey = keyof typeof MICRO_APPS;
