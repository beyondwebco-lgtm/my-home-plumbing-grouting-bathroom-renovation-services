"use client";

import { useState, useRef } from "react";
import { Play, Film, CheckCircle2, Clock } from "lucide-react";
import { projectVideos, type ProjectVideo } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

function VideoCard({ video }: { video: ProjectVideo }) {
  const [hasStarted, setHasStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    setHasStarted(true);
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {
        // Ignore autoplay promise rejection if browser blocks it
      });
    });
  };

  return (
    <Reveal className="group flex flex-col overflow-hidden rounded-3xl border border-border-subtle bg-white shadow-[0_10px_32px_rgba(16,42,67,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_48px_rgba(16,42,67,0.1)] sm:flex-row">
      {/* Portrait Video Container (9:16) */}
      <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-navy-deep sm:w-[220px] md:w-[240px]">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          preload="none"
          playsInline
          controls={hasStarted}
          aria-label={video.posterAlt}
          className="h-full w-full object-cover"
        >
          Your browser does not support HTML5 video playback.
        </video>

        {!hasStarted && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Play video: ${video.title}`}
            className="absolute inset-0 flex flex-col items-center justify-center bg-navy-deep/25 transition-colors duration-300 hover:bg-navy-deep/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-aqua"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue text-white shadow-[0_10px_28px_rgba(22,119,255,0.45)] ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-navy-deep/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Clock className="h-3 w-3 text-aqua" aria-hidden="true" />
              {video.duration}
            </span>
          </button>
        )}
      </div>

      {/* Details Column */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold tracking-wide text-blue uppercase ring-1 ring-border-subtle">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            {video.category}
          </span>
          <h3 className="mt-4 font-heading text-xl font-extrabold leading-snug text-navy">
            {video.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
            {video.description}
          </p>

          <ul className="mt-5 space-y-2">
            {video.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2 text-xs font-semibold text-navy/90"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-aqua"
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {!hasStarted && (
          <div className="mt-6 border-t border-border-subtle pt-4">
            <button
              type="button"
              onClick={handlePlay}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue transition-colors hover:text-navy"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Watch Site Video
            </button>
          </div>
        )}
      </div>
    </Reveal>
  );
}

interface ProjectVideosSectionProps {
  id?: string;
  background?: "white" | "surface";
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function ProjectVideosSection({
  id = "site-videos",
  background = "surface",
  eyebrow = "Real Site Videos",
  title = "See Our Plumbing Work in Action",
  description = "Short, optimised field clips showcasing exterior pipeline repairs, washbasin installations, and live flow testing.",
}: ProjectVideosSectionProps) {
  const bgClass =
    background === "surface"
      ? "border-y border-border-subtle bg-surface"
      : "bg-white";

  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 lg:py-24 ${bgClass}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {projectVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
