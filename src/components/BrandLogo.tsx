import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center focus-visible:outline-none ${className}`}
      aria-label={`${siteConfig.brandShort} — Home`}
    >
      <span
        className={`inline-flex items-center transition-transform duration-200 group-hover:scale-[1.015] ${
          isLight
            ? "rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/20"
            : ""
        }`}
      >
        <Image
          src="/images/logo.webp"
          alt="My Home Plumbing — Plumbing, Grouting, Bathroom Renovation"
          width={800}
          height={243}
          priority
          className={`w-auto object-contain ${
            isLight ? "h-12 sm:h-13" : "h-11 sm:h-[50px]"
          }`}
        />
      </span>
    </Link>
  );
}
