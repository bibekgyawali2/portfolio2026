import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/StructuredData";
import { emphasize } from "@/components/emphasize";
import { identity } from "@/content/profile";
import { projects } from "@/content/projects";
import { createBreadcrumbSchema, site } from "@/content/site";

const description =
  "A research tool, a final-year hardware project, a municipal app, and two machine learning projects by Bibek Gyawali.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: `${site.url}/projects` },
  openGraph: {
    title: `Projects | ${identity.name}`,
    description,
    url: `${site.url}/projects`,
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${identity.name}`,
    description,
  },
};

const projectsPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${site.url}/projects/#collection`,
      url: `${site.url}/projects`,
      name: `Projects | ${identity.name}`,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#person` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          description: project.summary,
          url: `${site.url}/projects/${project.slug}`,
        })),
      },
    },
    createBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Projects", url: "/projects" },
    ]),
  ],
};

export default function Projects() {
  const sorted = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <>
      <StructuredData data={projectsPageSchema} />
      <p className="back">
        <Link href="/">← {identity.name}</Link>
      </p>
      <section aria-labelledby="projects-heading">
        <h1 id="projects-heading" style={{ marginBottom: "2rem" }}>Projects</h1>
        <ul className="entries">
          {sorted.map((project) => (
            <li key={project.slug}>
              <article className="entry">
                <header className="entry-head">
                  <h2 className="title">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="date">{project.period ?? project.year}</p>
                </header>
                <p className="role">{project.kind}</p>
                <ul className="dash">
                  <li>{emphasize(project.summary)}</li>
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
