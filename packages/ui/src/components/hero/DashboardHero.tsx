"use client";
import * as React from "react";

export type DashboardHeroProps = {
  /** Large title */
  title: React.ReactNode;
  /** Optional subtitle under title */
  subtitle?: React.ReactNode;
  /** Right side actions (buttons, breadcrumbs...) */
  actions?: React.ReactNode;
  /** Optional background image url */
  bgImageSrc?: string;
  /** Optional left icon */
  icon?: React.ReactNode;
  /** Variant style: solid or glass */
  variant?: "solid" | "glass";
  className?: string;
};

export default function DashboardHero({
  title,
  subtitle,
  actions,
  bgImageSrc,
  icon,
  variant = "solid",
  className,
}: DashboardHeroProps) {
  const base = "relative overflow-hidden rounded-2xl border shadow-sm";
  const solid = "bg-card text-card-foreground"; // ← نفس الكارد
  const glass =
    "bg-card/60 text-card-foreground backdrop-blur supports-[backdrop-filter]:bg-card/40";

  return (
    <section
      className={[base, variant === "glass" ? glass : solid, className]
        .filter(Boolean)
        .join(" ")}
    >
      {/* BG image (اختياري). لا نضيف أي gradients */}
      {bgImageSrc && (
        <img
          src={bgImageSrc}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20 pointer-events-none"
        />
      )}

      <div className="relative p-5 sm:p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex items-start gap-3">
            {icon && (
              <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-forground text-4xl">
                {icon}
              </span>
            )}
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
          </div>

          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
