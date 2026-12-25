import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-surface px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="font-heading text-sm font-bold tracking-[0.14em] text-blue uppercase">
          Page Not Found
        </p>
        <h1 className="mt-2 font-heading text-4xl font-extrabold text-navy sm:text-5xl">
          404
        </h1>
        <p className="mt-4 text-base text-slate-muted">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[10px] bg-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-hover"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services/"
            className="inline-flex items-center gap-2 rounded-[10px] border border-border-subtle bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
