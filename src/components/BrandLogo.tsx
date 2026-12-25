import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showSubtitle = true,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 shrink-0 focus-visible:outline-none ${className}`}
      aria-label={`${siteConfig.brandShort} — Home`}
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-[1.03] ${
          isLight
            ? "bg-white/10 ring-1 ring-white/20"
            : "bg-navy ring-1 ring-navy/10"
        }`}
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
        >
          {/* Architectural roof outline */}
          <path
            d="M4 13.5L14 5L24 13.5"
            stroke={isLight ? "#FFFFFF" : "#FFFFFF"}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Clean droplet shape nestled under roof */}
          <path
            d="M14 11C14 11 19 16.4 19 19.6C19 22.36 16.76 24.5 14 24.5C11.24 24.5 9 22.36 9 19.6C9 16.4 14 11 14 11Z"
            fill="#1677FF"
          />
          {/* Aqua highlight curve inside droplet */}
          <path
            d="M11.6 19.5C11.6 20.9 12.65 22.1 14 22.25"
            stroke="#06B6D4"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[15px] font-extrabold tracking-[0.04em] sm:text-[16px] ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          MY HOME <span className={isLight ? "text-aqua" : "text-blue"}>PLUMBING</span>
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.06em] uppercase ${
              isLight ? "text-slate-300" : "text-slate-muted"
            }`}
          >
            Plumbing · Grouting · Renovation
          </span>
        )}
      </span>
    </Link>
  );
}
