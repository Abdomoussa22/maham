// سجلّ التطبيقات والمنافذ (غَيّر المنافذ حسب التطبيق )
export const MICRO_APPS = {
  auth: { origin: process.env.NEXT_PUBLIC_AUTH_ORIGIN ?? "http://127.0.0.1:3010" },
  dashboard: {origin: process.env.NEXT_PUBLIC_DASHBOARD_ORIGIN ?? "http://127.0.0.1:3001",},
  hr: { origin: process.env.NEXT_PUBLIC_HR_ORIGIN ?? "http://127.0.0.1:3002" },
  executiveDashboard: { origin: process.env.NEXT_PUBLIC_EXECUTIVE_DASHBOARD_ORIGIN ?? "http://127.0.0.1:3004" },
  boulevard: { origin: process.env.NEXT_PUBLIC_BOULEVARD_ORIGIN ?? "http://127.0.0.1:3005" },
  finance: { origin: process.env.NEXT_PUBLIC_FINANCE_ORIGIN ?? "http://127.0.0.1:3006" },
  marketing: { origin: process.env.NEXT_PUBLIC_MARKETING_ORIGIN ?? "http://127.0.0.1:3007" },
  sales: { origin: process.env.NEXT_PUBLIC_SALES_ORIGIN ?? "http://127.0.0.1:3008" },
  clientsVendors: { origin: process.env.NEXT_PUBLIC_CLIENTS_VENDORS_ORIGIN ?? "http://127.0.0.1:3009" },
  support: { origin: process.env.NEXT_PUBLIC_SUPPORT_ORIGIN ?? "http://127.0.0.1:3011" },
  operations: { origin: process.env.NEXT_PUBLIC_OPERATIONS_ORIGIN ?? "http://127.0.0.1:3012" },
  contracts: { origin: process.env.NEXT_PUBLIC_CONTRACTS_ORIGIN ?? "http://127.0.0.1:3013" },
  analytics: { origin: process.env.NEXT_PUBLIC_ANALYTICS_ORIGIN ?? "http://127.0.0.1:3014" },
  visitors: { origin: process.env.NEXT_PUBLIC_VISITORS_ORIGIN ?? "http://127.0.0.1:3015" },
  teamPerformance: { origin: process.env.NEXT_PUBLIC_TEAM_PERFORMANCE_ORIGIN ?? "http://127.0.0.1:3016" },
  integrationHub: { origin: process.env.NEXT_PUBLIC_INTEGRATION_HUB_ORIGIN ?? "http://127.0.0.1:3017" },
  crisis: { origin: process.env.NEXT_PUBLIC_CRISIS_ORIGIN ?? "http://127.0.0.1:3018" },
  settings: { origin: process.env.NEXT_PUBLIC_SETTINGS_ORIGIN ?? "http://127.0.0.1:3019" },
  events: { origin: process.env.NEXT_PUBLIC_EVENTS_ORIGIN ?? "http://127.0.0.1:3020" },
  // زوّد غيرهم بحرية
} as const;

export type MicroAppKey = keyof typeof MICRO_APPS;
