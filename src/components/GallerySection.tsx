"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/site-content";

interface GallerySectionProps {
  showAll?: boolean;
  limit?: number;
}

export function GallerySection({ showAll = true, limit }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const displayed = limit && !showAll ? filtered.slice(0, limit) : filtered;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + displayed.length) % displayed.length
    );
  }, [displayed.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % displayed.length
    );
  }, [displayed.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
      if (e.key === "ArrowRight") nextLightbox();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, prevLightbox, nextLightbox]);

  const activeLightboxItem =
    lightboxIndex !== null ? displayed[lightboxIndex] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div
        className="flex flex-wrap items-center justify-center gap-2"
        role="tablist"
        aria-label="Filter gallery by category"
      >
        {galleryCategories.map((category) => {
          const active = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "bg-blue text-white shadow-[0_6px_18px_rgba(22,119,255,0.28)]"
                  : "border border-border-subtle bg-white text-charcoal/80 hover:border-blue/40 hover:text-blue"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Image Grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {displayed.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(16,42,67,0.1)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-navy-deep/0 transition-colors duration-300 group-hover:bg-navy-deep/35"
                  aria-hidden="true"
                />
                <span className="absolute left-3 top-3 rounded-full bg-navy-deep/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <span
                  className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-heading text-base font-bold text-navy group-hover:text-blue transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                  {item.description}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mt-6 text-center text-xs text-slate-muted">
        All gallery images currently shown are illustrative visual examples. Genuine
        completed project photographs can replace these directly in{" "}
        <code className="rounded bg-surface px-1.5 py-0.5 text-[11px] text-navy">
          public/images/
        </code>
        .
      </p>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${activeLightboxItem.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-navy shadow-2xl ring-1 ring-white/10"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-deep/80 text-white backdrop-blur-sm transition-colors hover:bg-blue"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image stage */}
              <div className="relative aspect-[4/3] w-full bg-black sm:aspect-[16/10]">
                <Image
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />

                {displayed.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevLightbox}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-deep/75 text-white backdrop-blur-sm transition-colors hover:bg-blue"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextLightbox}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-deep/75 text-white backdrop-blur-sm transition-colors hover:bg-blue"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption bar */}
              <div className="flex flex-col gap-2 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-aqua uppercase">
                    {activeLightboxItem.category} · {activeLightboxItem.tag}
                  </span>
                  <h3 className="mt-0.5 font-heading text-lg font-bold">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-300">
                    {activeLightboxItem.description}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-slate-400">
                  {lightboxIndex + 1} / {displayed.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
