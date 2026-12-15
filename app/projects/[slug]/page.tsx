import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { StructuredData } from "@/components/StructuredData";
import { emphasize } from "@/components/emphasize";
import { identity } from "@/content/profile";
import { createBreadcrumbSchema, createProjectSchema, site } from "@/content/site";
import { projectBySlug, projects } from "@/content/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = projectBySlug((await params).slug);

  if (!project) return {};

  const pageTitle = `${project.title} | ${identity.name}`;

  return {
    title: project.title,
    description: project.summary,
    keywords: [project.title, project.kind, ...project.facts.map((f) => f.description), identity.name],
    alternates: { canonical: `${site.url}/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: pageTitle,
      description: project.summary,
      url: `${site.url}/projects/${project.slug}`,
      siteName: site.name,
      locale: site.locale,
      authors: [site.url],
      tags: [project.kind, ...project.facts.map((f) => f.description)],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: project.summary,
    },
  };
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default async function ProjectPage({ params }: Params) {
  const project = projectBySlug((await params).slug);

  if (!project) notFound();

  const pageSchemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      createProjectSchema(project),
      createBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Projects", url: "/projects" },
        { name: project.title, url: `/projects/${project.slug}` },
      ]),
    ],
  };

  const links = [
    project.demo
      ? { href: project.demo, label: project.demoLabel || "Live site" }
      : null,
    project.repo ? { href: project.repo, label: "GitHub" } : null,
  ].filter((l): l is { href: string; label: string } => l !== null);

  return (
    <article>
      <StructuredData data={pageSchemaGraph} />
      <p className="back">
        <Link href="/projects">← All projects</Link>
      </p>

      <section className="page-head" aria-labelledby="project-heading">
        <h1 id="project-heading">{project.title}</h1>
        <p className="meta" style={{ marginTop: "0.5rem" }}>
          {project.kind} · {project.period ?? project.year}
        </p>
        <p className="lede">{project.lede}</p>
        {links.length ? (
          <ul className="links" aria-label="Project links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} {...external}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section aria-labelledby="facts-heading">
        <h2 id="facts-heading">Details</h2>
        <dl className="facts">
          {project.facts.map((f) => (
            <div key={f.term} style={{ display: "contents" }}>
              <dt>{f.term}</dt>
              <dd>{f.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.sections.map((section) => (
        <section key={section.heading} aria-label={section.heading}>
          <h2>{section.heading}</h2>
          <ul className="dash">
            {section.body.map((text) => (
              <li key={text}>{emphasize(text)}</li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
