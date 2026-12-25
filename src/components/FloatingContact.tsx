"use client";

import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { buildQuickWhatsAppUrl, getPhoneHref } from "@/config/site";

export function FloatingContact() {
  return (
    <>
      {/* Desktop & Tablet Floating Action Buttons */}
      <div
        className="fixed right-5 bottom-6 z-40 hidden flex-col items-end gap-3 lg:flex"
        aria-label="Quick Contact Actions"
      >
        <a
          href={getPhoneHref()}
          aria-label="Call My Home Plumbing"
          className="group flex h-12 items-center gap-0 overflow-hidden rounded-full bg-navy text-white shadow-[0_10px_28px_rgba(16,42,67,0.3)] transition-all duration-300 hover:bg-blue hover:pr-5"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[110px] group-hover:opacity-100">
            Call Now
          </span>
        </a>

        <a
          href={buildQuickWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with My Home Plumbing"
          className="group flex h-13 items-center gap-0 overflow-hidden rounded-full bg-[#1F9D55] text-white shadow-[0_10px_28px_rgba(31,157,85,0.38)] transition-all duration-300 hover:bg-[#198749] hover:pr-5"
        >
          <span className="flex h-13 w-13 shrink-0 items-center justify-center">
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[140px] group-hover:opacity-100">
            WhatsApp Enquiry
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-white/98 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(16,42,67,0.08)] backdrop-blur-md lg:hidden"
        aria-label="Mobile Quick Booking Bar"
      >
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
          <a
            href={getPhoneHref()}
            className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-navy/15 bg-surface px-2.5 py-2.5 text-[13px] font-semibold text-navy transition-colors active:bg-border-subtle"
          >
            <Phone className="h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
            Call Now
          </a>

          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#1F9D55] px-2.5 py-2.5 text-[13px] font-semibold text-white transition-colors active:bg-[#198749]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>

          <Link
            href="/contact/"
            className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-blue px-2.5 py-2.5 text-[13px] font-semibold text-white transition-colors active:bg-blue-hover"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            Book Service
          </Link>
        </div>
      </div>
    </>
  );
}
