"use client";

import { useState, useRef, useCallback, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { MoveHorizontal, ArrowRight, Info } from "lucide-react";
import { transformationExamples, type TransformationExample } from "@/data/site-content";
import { SectionHeading, Reveal } from "@/components/MotionPrimitives";

function ComparisonViewer({ item }: { item: TransformationExample }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Slider Viewport */}
      <div className="lg:col-span-7">
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison for ${item.title}. Drag or use left and right arrow keys.`}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          className="no-select-drag relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-2xl border border-border-subtle bg-navy-deep shadow-[0_18px_45px_rgba(16,42,67,0.12)] touch-none"
        >
          {/* After Image (full base layer) */}
          <Image
            src={item.afterImage}
            alt={item.afterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="pointer-events-none object-cover object-center"
            draggable={false}
          />

          {/* Before Image (clipped left layer) */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              clipPath: `inset(0 ${100 - position}% 0 0)`,
            }}
          >
            <Image
              src={item.beforeImage}
              alt={item.beforeAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
              draggable={false}
            />
          </div>

          {/* Corner Labels */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
            Before
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-blue/90 px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
            After
          </span>

          {/* Vertical Divider Line + Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy text-white shadow-lg">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Bottom drag hint */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
            <span className="rounded-full bg-navy-deep/75 px-3 py-1 text-[11px] font-medium text-white/95 backdrop-blur-sm">
              Drag slider to compare
            </span>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="lg:col-span-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-aqua/40 bg-aqua/10 px-3 py-1 text-xs font-semibold text-navy">
          <Info className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
          Illustrative Visual Example
        </div>
        <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-slate-muted">
          {item.description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {item.highlights.map((hl) => (
            <li
              key={hl}
              className="rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-semibold text-navy"
            >
              {hl}
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs leading-relaxed text-slate-muted/90">
          Note: Images shown here are illustrative concepts representing typical
          service outcomes until verified project photographs are added.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/contact/?service=Bathroom+Renovation"
            className="inline-flex items-center gap-2 rounded-[10px] bg-blue px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-hover"
          >
            Request an Assessment
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/gallery/"
            className="inline-flex items-center gap-2 rounded-[10px] border border-border-subtle bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-surface"
          >
            View Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}

export function BathroomTransformationSection() {
  const [selectedId, setSelectedId] = useState(transformationExamples[0].id);
  const selectedItem =
    transformationExamples.find((t) => t.id === selectedId) ??
    transformationExamples[0];

  return (
    <section
      id="transformations"
      className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Before & After Comparisons"
          title="From Ordinary Bathrooms to Beautiful Spaces"
          description="Explore illustrative side-by-side comparisons showing how focused grouting, upgraded sanitaryware, and complete renovations elevate everyday wet areas."
        />

        {/* Category Selector Tabs */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap justify-center gap-2.5">
          {transformationExamples.map((example) => {
            const active = example.id === selectedId;
            return (
              <button
                key={example.id}
                type="button"
                onClick={() => setSelectedId(example.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-navy text-white shadow-[0_8px_20px_rgba(16,42,67,0.2)]"
                    : "border border-border-subtle bg-surface text-charcoal/80 hover:border-navy/30 hover:text-navy"
                }`}
              >
                {example.title}
              </button>
            );
          })}
        </Reveal>

        {/* Active Comparison Card */}
        <Reveal
          key={selectedItem.id}
          delay={0.05}
          yOffset={10}
          className="mt-10 rounded-3xl border border-border-subtle bg-white p-5 shadow-[0_12px_40px_rgba(16,42,67,0.05)] sm:p-8"
        >
          <ComparisonViewer item={selectedItem} />
        </Reveal>
      </div>
    </section>
  );
}
