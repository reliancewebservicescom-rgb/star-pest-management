import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 text-center">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-10 border border-slate-200 shadow-xl">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-gold-300">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <p className="font-display text-sm font-bold uppercase tracking-widest text-gold-600">
          404 Error
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-navy-900">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          The page you are looking for might have been moved or doesn&apos;t
          exist. Let&apos;s get you back to Star Pest Management.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-navy-btn px-6 py-3 font-display text-sm font-bold text-white shadow-md"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-navy-200 px-6 py-3 font-display text-sm font-semibold text-navy-800 hover:bg-navy-50"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </section>
  );
}
