import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, serializeJsonLd } from "@/lib/site";
import { preventWidow } from "@/lib/utils";

export const metadata: Metadata = {
  title: "VoxaView privacy policy",
  description:
    "How VoxaView handles images and analysis on your device, purchases, exports, and local data deletion.",
  alternates: {
    canonical: "/voxaview/privacy/",
  },
  openGraph: {
    title: `VoxaView privacy policy | ${SITE_NAME}`,
    description:
      "How VoxaView handles images and analysis on your device, purchases, exports, and local data deletion.",
    url: `${SITE_URL}/voxaview/privacy/`,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/voxaview/privacy/#webpage`,
      url: `${SITE_URL}/voxaview/privacy/`,
      name: `VoxaView privacy policy | ${SITE_NAME}`,
      description:
        "How VoxaView handles images and analysis on your device, purchases, exports, and local data deletion.",
      dateModified: "2026-09-30",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#app-voxaview` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "VoxaView privacy policy",
          item: `${SITE_URL}/voxaview/privacy/`,
        },
      ],
    },
  ],
};

const sections = [
  {
    title: "Images and analysis stay on your device",
    body: "VoxaView processes imported images and scientific data on your device. The app does not automatically upload your images, image metadata, annotations, or measurements to the developer or RevenueCat. Imported copies and your latest analysis are stored in the app's local workspace so you can resume after restarting.",
  },
  {
    title: "Purchases and subscriptions",
    body: "Apple or Google processes your payment. VoxaView uses RevenueCat to check subscription access, present purchase options, and restore purchases. These services receive purchase and subscription information, an app user identifier, and technical information needed to provide their services. VoxaView does not receive your payment card details. Purchase services may require a network connection.",
  },
  {
    title: "Exports and sharing",
    body: "Files leave the app when you choose an export or share destination. Measurement CSV files include image metadata, which may contain names or other identifying information from the original file. Your chosen destination handles shared files under its own privacy policy.",
  },
  {
    title: "Retention and deletion",
    body: "Imported copies, saved analysis, and exports remain in the local workspace until you delete them or uninstall the app. Temporary previews and shared-file staging copies may also be stored locally. Use Delete Local Data on the Imports screen to remove VoxaView's imported copies, saved analysis, exports, and shared-file staging copies. This does not delete your original files, copies already shared elsewhere, store purchase records, or copies held in device backups. Device backup settings may include app data.",
  },
  {
    title: "Contact",
    body: (
      <>
        For privacy questions, contact the developer through{" "}
        <a href="https://ryanjhchen.com/support/"
          className="underline underline-offset-4 hover:text-foreground">
          VoxaView&apos;s support page
        </a>.
        You can also read this policy offline in the app&apos;s&nbsp;Settings.
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <main
      id="main-content"
      aria-labelledby="policy-title"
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
      <article aria-labelledby="policy-title">
        <header className="mb-12 border-b border-border pb-8">
          <h1
            id="policy-title"
            className="text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl"
          >
            VoxaView privacy policy
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Updated <time dateTime="2026-09-30">September 30, 2026</time>
          </p>
        </header>
        <div className="space-y-9">
          {sections.map((section, index) => {
            const headingId = `policy-section-${index + 1}`;
            return (
              <section key={section.title} aria-labelledby={headingId}>
                <h2 id={headingId} className="text-lg font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  {typeof section.body === "string" ? preventWidow(section.body) : section.body}
                </p>
              </section>
            );
          })}
        </div>
      </article>
    </main>
  );
}
