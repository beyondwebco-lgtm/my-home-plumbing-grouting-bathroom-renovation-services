"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { navigationItems } from "@/data/site-content";
import { getPhoneHref, siteConfig } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    const normPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    const normHref = href.endsWith("/") ? href : `${href}/`;
    if (normHref === "/") return normPath === "/";
    return normPath.startsWith(normHref);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border-subtle/90 bg-white/95 shadow-[0_6px_28px_rgba(16,42,67,0.07)] backdrop-blur-md"
          : "border-b border-border-subtle/60 bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo variant="dark" showSubtitle={true} />

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-blue"
                    : "text-charcoal/85 hover:bg-surface hover:text-navy"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-blue"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Button */}
        <div className="hidden items-center gap-3 shrink-0 lg:flex">
          <Link
            href="/contact/"
            className="inline-flex whitespace-nowrap items-center gap-2 rounded-[10px] bg-blue px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(22,119,255,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-hover"
          >
            Book a Service
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-white text-navy transition-colors hover:bg-surface lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-20 z-40 bg-navy/50 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-drawer"
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-20 z-50 border-b border-border-subtle bg-white shadow-2xl lg:hidden"
            >
              <nav className="mx-auto flex max-w-7xl flex-col px-4 py-5 sm:px-6">
                <ul className="flex flex-col gap-1">
                  {navigationItems.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                            active
                              ? "bg-blue/8 text-blue"
                              : "text-navy hover:bg-surface"
                          }`}
                        >
                          {item.label}
                          <ArrowRight
                            className={`h-4 w-4 ${
                              active ? "text-blue" : "text-slate-400"
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-border-subtle pt-5 sm:grid-cols-2">
                  <a
                    href={getPhoneHref()}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-border-subtle bg-surface px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy/30"
                  >
                    <Phone className="h-4 w-4 text-blue" aria-hidden="true" />
                    Call: {siteConfig.contact.phoneDisplay}
                  </a>
                  <Link
                    href="/contact/"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-hover"
                  >
                    Book a Service
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
