"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { heroSlides } from "@/data/site-content";

const AUTO_SLIDE_MS = 6500;

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(nextSlide, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced, nextSlide]);

  const activeSlide = heroSlides[current];

  return (
    <section
      aria-label="Featured Services"
      className="relative h-[580px] w-full overflow-hidden bg-navy-deep sm:h-[640px] lg:h-[700px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Background Slides */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            fill
            priority={current === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Deep readable directional overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0b1f33]/92 via-[#102a43]/72 to-[#102a43]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0b1f33]/65 via-transparent to-[#0b1f33]/25"
            aria-hidden="true"
          />
        </motion.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-12 pt-6 sm:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReduced ? 0 : -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-aqua/35 bg-navy-deep/55 px-4 py-1.5 text-xs font-semibold tracking-[0.1em] text-aqua uppercase backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua" aria-hidden="true" />
                {activeSlide.badge}
              </div>

              <h1 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                {activeSlide.heading}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {activeSlide.description}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href={activeSlide.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-blue px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(22,119,255,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-hover sm:text-[15px]"
                >
                  {activeSlide.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={activeSlide.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/55 hover:bg-white/20 sm:text-[15px]"
                >
                  {activeSlide.secondaryCta.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:bottom-8 sm:px-6 lg:px-8">
        {/* Slide Indicators */}
        <div
          className="flex items-center gap-2.5"
          role="tablist"
          aria-label="Choose hero slide"
        >
          {heroSlides.map((slide, idx) => {
            const active = idx === current;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${idx + 1}: ${slide.badge}`}
                onClick={() => setCurrent(idx)}
                className={`group relative h-2.5 overflow-hidden rounded-full transition-all duration-300 ${
                  active ? "w-11 bg-white/30" : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              >
                {active && (
                  <motion.span
                    key={`${slide.id}-${current}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: paused || prefersReduced ? 0 : AUTO_SLIDE_MS / 1000,
                      ease: "linear",
                    }}
                    className="absolute inset-0 origin-left rounded-full bg-aqua"
                  />
                )}
              </button>
            );
          })}
          <span className="ml-2 hidden text-xs font-medium tracking-wider text-slate-300 sm:inline">
            0{current + 1} / 0{heroSlides.length}
          </span>
        </div>

        {/* Manual Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy-deep/50 text-white backdrop-blur-sm transition-colors hover:border-aqua hover:bg-aqua hover:text-navy-deep"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy-deep/50 text-white backdrop-blur-sm transition-colors hover:border-aqua hover:bg-aqua hover:text-navy-deep"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
