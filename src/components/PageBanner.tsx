import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="relative bg-navy-luxury text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold-400/20 animate-spin-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-gold-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-18 sm:pb-20 md:pl-16 lg:pl-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-gold-300 transition-colors"
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-gold-300 transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold-300 font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <span className="eyebrow-pill bg-gold-500/15 border border-gold-300/40 text-gold-300 mb-4">
          {eyebrow}
        </span>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] max-w-3xl">
          {title}{" "}
          {highlight && <span className="gold-underline">{highlight}</span>}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
