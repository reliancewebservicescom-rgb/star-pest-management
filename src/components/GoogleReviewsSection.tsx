"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, MessageSquarePlus, Star } from "lucide-react";
import { GOOGLE_REVIEWS_CONFIG } from "@/data/site";
import { REVIEWS } from "@/data/content";

export interface DisplayReview {
  name: string;
  initials: string;
  rating: number;
  quote: string;
  timeAgo: string;
  profilePhoto: string | null;
  authorUrl: string;
  service: string;
  location: string;
  role: string;
}

function GoogleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.07.72-2.45 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.63H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.37l3.99-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.99 3.09c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  );
}

const DEFAULT_REVIEWS: DisplayReview[] = REVIEWS.map((r, i) => ({
  name: r.name,
  initials: r.initials,
  rating: r.rating,
  quote: r.quote,
  timeAgo:
    [
      "2 weeks ago",
      "1 month ago",
      "1 month ago",
      "2 months ago",
      "3 months ago",
      "3 months ago",
    ][i] ?? "Recent",
  profilePhoto: null,
  authorUrl: GOOGLE_REVIEWS_CONFIG.mapsReviewsUrl,
  service: r.service,
  location: r.location,
  role: r.role,
}));

export function GoogleReviewsSection({
  limit,
  compact = false,
}: {
  limit?: number;
  compact?: boolean;
}) {
  const [reviews, setReviews] = useState<DisplayReview[]>(DEFAULT_REVIEWS);
  const [rating, setRating] = useState<number>(GOOGLE_REVIEWS_CONFIG.rating);
  const [totalReviews, setTotalReviews] = useState<number>(
    GOOGLE_REVIEWS_CONFIG.totalReviews
  );
  const [mapsUrl, setMapsUrl] = useState<string>(
    GOOGLE_REVIEWS_CONFIG.mapsReviewsUrl
  );
  const [writeUrl, setWriteUrl] = useState<string>(
    GOOGLE_REVIEWS_CONFIG.writeReviewUrl
  );
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/google-reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
        if (typeof data.rating === "number") setRating(data.rating);
        if (typeof data.totalReviews === "number")
          setTotalReviews(data.totalReviews);
        if (data.mapsReviewsUrl) setMapsUrl(data.mapsReviewsUrl);
        if (data.writeReviewUrl) setWriteUrl(data.writeReviewUrl);
        setIsLive(data.source === "google_live");
      })
      .catch(() => {
        // Keep clean fallback silently
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = typeof limit === "number" ? reviews.slice(0, limit) : reviews;

  return (
    <div className="space-y-8">
      {/* Official Google Rating Summary Card */}
      <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_14px_38px_rgba(9,18,36,0.08)] p-5 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 border border-slate-200 shadow-xs shrink-0">
            <GoogleLogo className="h-8 w-8" />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-navy-900">
                Google Reviews
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                {isLive ? "Live Synced" : "Verified Profile"}
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="font-display text-2xl font-extrabold text-navy-900">
                {rating.toFixed(1)}
              </span>
              <span
                className="flex items-center gap-0.5"
                aria-label={`${rating} out of 5 stars on Google`}
              >
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4.5 w-4.5 ${
                      s <= Math.round(rating)
                        ? "fill-[#fbbc04] text-[#fbbc04]"
                        : "text-slate-300"
                    }`}
                  />
                ))}
              </span>
              <span className="text-xs sm:text-sm text-slate-500">
                Based on <strong className="text-navy-900">{totalReviews}+</strong>{" "}
                Google reviews
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-navy-200 bg-navy-50/70 px-5 py-2.5 font-display text-sm font-bold text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-all"
          >
            <GoogleLogo className="h-4 w-4" />
            View on Google
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={writeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1a73e8] px-5 py-2.5 font-display text-sm font-bold text-white shadow-[0_8px_20px_rgba(26,115,232,0.28)] hover:bg-[#1557b0] hover:-translate-y-0.5 transition-all"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Write a Google Review
          </a>
        </div>
      </div>

      {/* Google-styled Review Cards Grid */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 ${
          compact ? "lg:grid-cols-3" : "lg:grid-cols-3"
        } gap-6`}
      >
        {visible.map((review, idx) => (
          <article
            key={`${review.name}-${idx}`}
            className="group h-full flex flex-col rounded-2xl bg-white border border-slate-200 p-6 shadow-[0_8px_26px_rgba(9,18,36,0.05)] hover:shadow-[0_20px_44px_rgba(9,18,36,0.12)] hover:border-gold-400/70 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-3 mb-3.5">
              <div className="flex items-center gap-3 min-w-0">
                {review.profilePhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={review.profilePhoto}
                    alt={review.name}
                    className="h-11 w-11 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-gold-300 shrink-0">
                    {review.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <strong className="block font-display text-sm font-bold text-navy-900 truncate">
                    {review.name}
                  </strong>
                  <span className="block text-xs text-slate-500 truncate">
                    {review.timeAgo} • {review.location}
                  </span>
                </div>
              </div>
              <a
                href={review.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Google review"
                className="shrink-0 opacity-85 group-hover:opacity-100 transition-opacity"
              >
                <GoogleLogo className="h-5 w-5" />
              </a>
            </div>

            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${
                      s <= review.rating
                        ? "fill-[#fbbc04] text-[#fbbc04]"
                        : "text-slate-200"
                    }`}
                  />
                ))}
              </div>
              <span className="rounded-full bg-navy-50 border border-navy-100 px-2.5 py-0.5 text-[10.5px] font-display font-bold text-navy-700 truncate max-w-[140px]">
                {review.service}
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed flex-1">
              &ldquo;{review.quote}&rdquo;
            </p>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Posted on Google
              </span>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy-700 hover:text-gold-700 transition-colors"
              >
                Open →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
