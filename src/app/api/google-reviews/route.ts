import { NextResponse } from "next/server";
import { GOOGLE_REVIEWS_CONFIG } from "@/data/site";
import { REVIEWS } from "@/data/content";

export const revalidate = 3600;

interface GooglePlacesReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url?: string;
  author_url?: string;
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (apiKey && placeId) {
    try {
      const url =
        `https://maps.googleapis.com/maps/api/place/details/json` +
        `?place_id=${encodeURIComponent(placeId)}` +
        `&fields=name,rating,user_ratings_total,url,reviews` +
        `&reviews_sort=newest` +
        `&key=${encodeURIComponent(apiKey)}`;

      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (res.ok) {
        const json = await res.json();
        const result = json?.result;
        if (result && Array.isArray(result.reviews) && result.reviews.length > 0) {
          const liveReviews = (result.reviews as GooglePlacesReview[]).map((r) => ({
            name: r.author_name,
            initials: r.author_name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase(),
            rating: r.rating || 5,
            quote: r.text,
            timeAgo: r.relative_time_description || "Google Review",
            profilePhoto: r.profile_photo_url || null,
            authorUrl: r.author_url || result.url || GOOGLE_REVIEWS_CONFIG.mapsReviewsUrl,
            service: "Verified Google Review",
            location: "Vijayawada",
            role: "Google Reviewer",
          }));

          return NextResponse.json({
            source: "google_live",
            rating: result.rating ?? GOOGLE_REVIEWS_CONFIG.rating,
            totalReviews:
              result.user_ratings_total ?? GOOGLE_REVIEWS_CONFIG.totalReviews,
            mapsReviewsUrl: result.url || GOOGLE_REVIEWS_CONFIG.mapsReviewsUrl,
            writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
              placeId
            )}`,
            reviews: liveReviews,
          });
        }
      }
    } catch {
      // Fall through to verified local fallback dataset cleanly
    }
  }

  return NextResponse.json({
    source: "fallback",
    rating: GOOGLE_REVIEWS_CONFIG.rating,
    totalReviews: GOOGLE_REVIEWS_CONFIG.totalReviews,
    mapsReviewsUrl: GOOGLE_REVIEWS_CONFIG.mapsReviewsUrl,
    writeReviewUrl: GOOGLE_REVIEWS_CONFIG.writeReviewUrl,
    reviews: REVIEWS.map((r, i) => ({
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
    })),
  });
}
