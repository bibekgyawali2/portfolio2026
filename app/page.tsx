import type { Metadata } from "next";
import { DataList } from "@/components/DataList";
import { Entry } from "@/components/Entry";
import {
  AwardIcon,
  BookIcon,
  BriefcaseIcon,
  CpuIcon,
  ExternalLinkIcon,
  FileTextIcon,
  FlaskIcon,
  GithubIcon,
  GraduationCapIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  TerminalIcon,
  TrophyIcon,
} from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CertificationCard } from "@/components/CertificationCard";
import { CopyEmail } from "@/components/CopyEmail";
import { certifications, credentials, hackathons, education, experience, identity, publications, referees, researchExperience, researchInterests } from "@/content/profile";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { MotionFadeIn } from "@/components/motion/MotionFadeIn";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

/** Credentials that have been filled in. Empty fields are left out entirely. */
const record = [
  { term: "Grade", description: credentials.gpa },
  { term: "Scale", description: credentials.gradingScale },
  {
    term: "English test",
    description: credentials.englishTest
      ? `${credentials.englishTest} (${credentials.englishTestDate})`
      : "",
  },
  {
    term: "GRE",
    description: credentials.gre
      ? `${credentials.gre} (${credentials.greDate})`
      : "",
  },
].filter((item) => item.description);

/** Projects shown on the front page; the rest live on /projects. */
const featured = ["noveltyaxis"];
const selectedProjects = projects.filter((p) => featured.includes(p.slug));

const chipBase =
  "inline-flex items-center gap-2 h-9 text-ink-soft text-[0.875rem] font-medium tracking-[-0.01em] no-underline transition-colors duration-140 hover:text-accent hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const chip = `${chipBase} px-3.5 rounded-full border border-rule hover:border-accent-border`;

const chipIcon = "w-4 h-4 shrink-0";

function renderLinkIcon(label: string) {
  const norm = label.toLowerCase();
  if (norm.includes("github")) return <GithubIcon className={chipIcon} />;
  if (norm.includes("linkedin")) return <LinkedinIcon className={chipIcon} />;
  return <ExternalLinkIcon className={chipIcon} />;
}

export default function Home() {
  return (
    <>
      <MotionFadeIn delay={0}>
        <PageHeader
          display
          title={identity.name}
          lede={identity.summary}
          links={
            <div className="flex flex-col gap-3.5">
              <ul className="m-0 p-0 list-none flex flex-wrap items-center gap-2">
                <li className="inline-flex items-center rounded-full border border-rule transition-colors duration-140 hover:border-accent-border">
                  <a
                    href={`mailto:${identity.email}`}
                    className={`${chipBase} pl-3.5 pr-2.5 rounded-l-full`}
                  >
                    <MailIcon className={chipIcon} />
                    <span>{identity.email}</span>
                  </a>
                  <span className="w-px h-4 bg-rule" aria-hidden="true" />
                  <span className="px-1.5">
                    <CopyEmail email={identity.email} />
                  </span>
                </li>
                {identity.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={chip}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {renderLinkIcon(link.label)}
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={identity.cv}
                    className={chip}
                    target="_blank"
                    rel="noopener"
                  >
                    <FileTextIcon className={chipIcon} />
                    <span>CV</span>
                    <span className="sr-only">(PDF, opens in a new tab)</span>
                  </a>
                </li>
              </ul>
              <div className="inline-flex items-center gap-1.5 text-[0.8125rem] text-ink-faint tracking-[-0.005em]">
                <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{identity.location}</span>
              </div>
            </div>
          }
        />
      </MotionFadeIn>

      <MotionFadeIn delay={0.06}>
        <Section
          title="Research interests"
          icon={<CpuIcon className="w-4 h-4 text-icon-research" />}
          className="mt-8 sm:mt-10"
        >
          <DataList items={researchInterests} />
        </Section>
      </MotionFadeIn>

      <MotionFadeIn delay={0.11}>
        <Section
          title="Publications"
          icon={<BookIcon className="w-4 h-4 text-icon-research" />}
        >
          {publications.map((pub) => (
            <Entry
              key={pub.title}
              when={pub.year}
              title={pub.title}
              byline={pub.authors}
              where={`${pub.venue} · ${pub.status}`}
              whereHref={pub.href}
              body={pub.body}
            />
          ))}
        </Section>
      </MotionFadeIn>

      <MotionFadeIn delay={0.14}>
        <Section
          title="Research experience"
          icon={<FlaskIcon className="w-4 h-4 text-icon-research" />}
        >
          {researchExperience.map((item) => (
            <Entry
              key={item.role}
              when={item.period}
              title={item.role}
              where={item.institution}
              body={item.body}
            />
          ))}
        </Section>
      </MotionFadeIn>

      <MotionFadeIn delay={0.16}>
        <Section
          title="Education"
          icon={<GraduationCapIcon className="w-4 h-4 text-icon-education" />}
        >
          {education.map((item) => (
            <Entry
              key={item.degree}
              when={item.period}
              title={item.degree}
              where={item.institution}
              body={item.body}
              note={item.note || undefined}
            />
          ))}

          {record.length > 0 && (
            <div className="mt-6">
              <DataList items={record} />
            </div>
          )}
        </Section>
      </MotionFadeIn>

      <MotionFadeIn delay={0.21}>
        <Section
          title="Work experience"
          icon={<BriefcaseIcon className="w-4 h-4 text-icon-experience" />}
          lede={experience.preamble || undefined}
        >
          {experience.roles.map((role) => (
            <Entry
              key={role.institution}
              when={role.period}
              title={role.role}
              where={role.institution}
              whereHref={role.institutionHref}
              logo={role.logo}
              body={role.body}
              note={role.note || undefined}
            />
          ))}
        </Section>
      </MotionFadeIn>

      <MotionFadeIn delay={0.26}>
        <Section
          title="Selected projects"
          icon={<TerminalIcon className="w-4 h-4 text-icon-projects" />}
          more={{ href: "/projects", label: "All projects" }}
        >
          {selectedProjects.map((project) => (
            <Entry
              key={project.slug}
              when={project.year}
              title={project.title}
              href={`/projects/${project.slug}`}
              where={
                project.demo
                  ? project.demo.includes("noveltyaxis.com")
                    ? "noveltyaxis.com"
                    : (project.demoLabel || project.demo.replace(/^https?:\/\//, "").replace(/\/$/, ""))
                  : undefined
              }
              whereHref={project.demo}
              body={[project.summary]}
            />
          ))}
        </Section>
      </MotionFadeIn>

      <MotionFadeIn delay={0.33}>
        <Section
          title="Hackathons"
          icon={<TrophyIcon className="w-4 h-4 text-icon-award" />}
        >
          <ul className="m-0 p-0 list-none space-y-1">
            {hackathons.map((item) => (
              <CertificationCard key={item.title} cert={item} />
            ))}
          </ul>
        </Section>
      </MotionFadeIn>

      <MotionFadeIn delay={0.36}>
        <Section
          title="Awards"
          icon={<AwardIcon className="w-4 h-4 text-icon-award" />}
        >
          <ul className="m-0 p-0 list-none space-y-1">
            {certifications.map((cert) => (
              <CertificationCard key={cert.title} cert={cert} />
            ))}
          </ul>
        </Section>
      </MotionFadeIn>

      {referees.length ? (
        <MotionFadeIn delay={0.42}>
          <Section title="Referees">
            <DataList items={referees} />
          </Section>
        </MotionFadeIn>
      ) : null}
    </>
  );
}
