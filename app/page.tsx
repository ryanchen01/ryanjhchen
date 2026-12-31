import Link from "next/link";
import { apps } from "@/lib/apps";
import { projects } from "@/lib/projects";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  serializeJsonLd,
} from "@/lib/site";
import { preventWidow } from "@/lib/utils";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: `mailto:${CONTACT_EMAIL}`,
      jobTitle: "Engineer in Nuclear Medicine",
      description:
        "Engineer in nuclear medicine building mobile games, scientific imaging apps, and open-source software.",
      sameAs: [GITHUB_URL],
      knowsAbout: [
        "Nuclear Medicine",
        "Medical Imaging",
        "DICOM",
        "NIfTI",
        "Scientific Software",
        "iOS Development",
        "Android Development",
        "C++",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    ...apps.map((app) => ({
      "@type": "MobileApplication",
      "@id": `${SITE_URL}/#app-${app.slug}`,
      name: app.name,
      url: `${SITE_URL}/#app-${app.slug}`,
      mainEntityOfPage: `${SITE_URL}/${app.slug}/privacy/`,
      image: `${SITE_URL}${app.icon}`,
      description: app.description,
      applicationCategory: app.applicationCategory,
      applicationSubCategory: app.applicationSubCategory,
      operatingSystem: app.operatingSystem,
      isAccessibleForFree: app.isAccessibleForFree,
      featureList: [...app.featureList],
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
    })),
    ...projects.map((project) => ({
      "@type": "SoftwareSourceCode",
      "@id": `${SITE_URL}/#project-${project.slug}`,
      name: project.name,
      url: project.href,
      codeRepository: project.href,
      programmingLanguage: project.language,
      applicationCategory: project.applicationCategory,
      description: project.description,
      author: { "@id": `${SITE_URL}/#person` },
    })),
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#apps-list`,
      name: "Apps by Ryan Chen",
      itemListElement: apps.map((app, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": `${SITE_URL}/#app-${app.slug}` },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main
      id="main-content"
      aria-labelledby="page-title"
      className="mx-auto w-full max-w-3xl px-6 py-10 sm:px-10 sm:py-14"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <nav
        aria-label="Primary navigation"
        className="mb-12 flex items-center justify-between gap-6 sm:mb-14"
      >
        <Link
          href="/"
          prefetch={false}
          aria-current="page"
          aria-label="Ryan Chen home"
          className="text-[16px] font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-white"
        >
          ryan chen
        </Link>
        <div className="flex items-center gap-6">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Ryan Chen on GitHub (opens in a new tab)"
            className="inline-flex min-h-8 items-center text-[14px] text-[#9a9a9a] transition-colors hover:text-white"
          >
            GitHub
          </a>
          <Link
            href="/support/"
            aria-label="Support and contact"
            className="inline-flex min-h-8 items-center text-[14px] text-[#9a9a9a] transition-colors hover:text-white"
          >
            Support
          </Link>
        </div>
      </nav>

      <header
        aria-labelledby="page-title"
        className="border-b border-border pb-12 sm:pb-14"
      >
        <h1
          id="page-title"
          className="text-[44px] font-bold leading-[1.04] tracking-[-0.04em] text-white sm:text-[52px]"
        >
          Hi, I&apos;m Ryan
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">
          {preventWidow("I'm an engineer in nuclear medicine making games and apps for fun.")}
        </p>
      </header>

      <section
        id="apps"
        aria-labelledby="apps-heading"
        className="border-b border-border py-10 sm:py-12"
      >
        <h2
          id="apps-heading"
          className="mb-7 text-[24px] font-semibold leading-tight tracking-[-0.035em] text-white"
        >
          Apps
        </h2>
        <ul
          aria-labelledby="apps-heading"
          className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-10"
        >
          {apps.map((app) => (
            <li key={app.slug} id={`app-${app.slug}`} className="flex">
              <article
                aria-labelledby={`app-${app.slug}-title`}
                aria-describedby={`app-${app.slug}-desc`}
                className="flex flex-1 flex-col"
              >
                <div className="flex items-center gap-3.5">
                  <picture className="size-10 shrink-0">
                    <source srcSet={app.iconWebp} type="image/webp" />
                    <img
                      src={app.icon}
                      alt=""
                      aria-hidden="true"
                      width={40}
                      height={40}
                      decoding="async"
                      fetchPriority="high"
                      className="size-10 rounded-[10px] border border-white/15 object-cover"
                    />
                  </picture>
                  <div className="min-w-0">
                    <h3
                      id={`app-${app.slug}-title`}
                      className="text-[16px] font-semibold leading-snug tracking-[-0.02em] text-foreground"
                    >
                      {app.name}
                    </h3>
                    <p
                      aria-label={`Available on ${app.platform}`}
                      className="text-[14px] leading-snug text-[#737373]"
                    >
                      {app.platform}
                    </p>
                  </div>
                </div>
                <p
                  id={`app-${app.slug}-desc`}
                  className="mt-3.5 text-[14px] leading-relaxed text-muted-foreground"
                >
                  {preventWidow(app.description)}
                </p>
                <div className="mt-auto pt-3.5">
                  <Link
                    href={`/${app.slug}/privacy/`}
                    className="inline-flex min-h-8 items-center text-[14px] font-medium text-primary underline-offset-4 transition-colors hover:text-[#a5b0ff] hover:underline"
                    aria-label={`Read ${app.name} privacy policy`}
                  >
                    Privacy policy
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="pt-10 sm:pt-12"
      >
        <h2
          id="projects-heading"
          className="mb-7 text-[24px] font-semibold leading-tight tracking-[-0.035em] text-white"
        >
          Projects
        </h2>
        <ul aria-labelledby="projects-heading" className="space-y-8">
          {projects.map((project) => (
            <li key={project.slug} id={`project-${project.slug}`}>
              <article
                aria-labelledby={`project-${project.slug}-title`}
                aria-describedby={`project-${project.slug}-desc`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 id={`project-${project.slug}-title`}>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.name} repository on GitHub (opens in a new tab)`}
                      className="text-[16px] font-semibold tracking-[-0.02em] text-white transition-colors hover:text-primary"
                    >
                      {project.name}
                    </a>
                  </h3>
                  <span
                    aria-label={`Primary language: ${project.language}`}
                    className="inline-flex items-center gap-1.5 text-[14px] text-[#8a8a8a]"
                  >
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: project.languageColor }}
                      aria-hidden="true"
                    />
                    {project.language}
                  </span>
                </div>
                <p
                  id={`project-${project.slug}-desc`}
                  className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground"
                >
                  {preventWidow(project.description)}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
