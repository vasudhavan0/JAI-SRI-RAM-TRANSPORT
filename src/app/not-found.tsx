import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { en } from "@/locales/en";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-bg-primary px-6 py-24 text-center">
      <div className="w-full max-w-md rounded-2xl border border-border-subtle bg-bg-card p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          {en.notFoundTitle}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {en.notFoundMessage}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-bg-primary transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {en.backHome}
        </Link>
      </div>
    </main>
  );
}
