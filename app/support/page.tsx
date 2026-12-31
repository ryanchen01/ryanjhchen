import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, serializeJsonLd } from "@/lib/site";
import { preventWidow } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Contact Ryan Chen for support, bug reports, or feedback for Ten & Twin, VoxaView, and other apps.",
  alternates: {
    canonical: "/support/",
  },
  openGraph: {
    title: `Support | ${SITE_NAME}`,
    description:
      "Contact Ryan Chen for support, bug reports, or feedback for Ten & Twin, VoxaView, and other apps.",
    url: `${SITE_URL}/support/`,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/support/#contactpage`,
      url: `${SITE_URL}/support/`,
      name: `Support | ${SITE_NAME}`,
      description:
        "Contact Ryan Chen for help with Ten & Twin, VoxaView, and other apps and games.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        email: `mailto:${CONTACT_EMAIL}`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: SITE_NAME,
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Support",
          item: `${SITE_URL}/support/`,
        },
      ],
    },
  ],
};

export default function Support() {
  return (
    <main
      id="main-content"
      aria-labelledby="support-heading"
      className="mx-auto w-full max-w-3xl px-6 py-12 sm:px-10 sm:py-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <nav aria-label="Breadcrumb" className="mb-12">
        <Link
          href="/"
          aria-label="Back to Ryan Chen home"
          className="inline-flex min-h-8 items-center gap-1.5 text-base font-medium text-primary underline-offset-4 transition-colors hover:text-[#a5b0ff] hover:underline"
        >
          <span aria-hidden="true">←</span> Ryan Chen
        </Link>
      </nav>

      <header className="mb-12 border-b border-border pb-8">
        <h1
          id="support-heading"
          className="text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl"
        >
          Support
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {preventWidow("Need help with one of my apps or games? Email me with your question or feedback.")}
        </p>
      </header>

      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="text-lg font-semibold tracking-tight">
          Contact
        </h2>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          aria-label={`Email Ryan Chen at ${CONTACT_EMAIL}`}
          className="mt-3 inline-flex min-h-8 max-w-full items-center whitespace-normal break-all text-base font-medium text-primary underline underline-offset-4 transition-colors hover:text-[#a5b0ff]"
        >
          {CONTACT_EMAIL}
        </a>
        <p className="mt-5 text-base leading-7 text-muted-foreground">
          {preventWidow(
            "If you're reporting a problem, include the app name, your device and operating system version, and what happened. Screenshots can help too."
          )}
        </p>
      </section>
    </main>
  );
}
