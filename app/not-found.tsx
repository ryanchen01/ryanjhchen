import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      aria-labelledby="not-found-heading"
      className="mx-auto w-full max-w-3xl px-6 py-20 sm:px-10 sm:py-32"
    >
      <h1 id="not-found-heading" className="text-3xl font-semibold tracking-tight">
        Page not found
      </h1>
      <Link
        href="/"
        aria-label="Back to Ryan Chen home"
        className="mt-6 inline-flex min-h-8 items-center text-base font-medium text-primary underline-offset-4 transition-colors hover:text-[#a5b0ff] hover:underline"
      >
        Back to Ryan Chen
      </Link>
    </main>
  );
}
