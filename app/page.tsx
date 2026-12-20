import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { emphasize } from "@/components/emphasize";
import {
  awards,
  education,
  experience,
  hackathons,
  identity,
  publicationGroups,
  researchInterests,
  type Listing,
} from "@/content/profile";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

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

/** Projects shown on the homepage; the rest live on /projects. */
const featured = ["noveltyaxis"];
const selectedProjects = projects.filter((p) => featured.includes(p.slug));

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="dash">
      {items.map((b) => (
        <li key={b}>{emphasize(b)}</li>
      ))}
    </ul>
  );
}

/** Bulleted rows with the year on the right (hackathons, awards). */
function Listings({ items }: { items: Listing[] }) {
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item.title}>
          <div className="entry-head">
            <p>
              <span className="title">{item.title}</span>, {item.detail}
              {item.href ? (
                <>
                  {" "}
                  <span className="meta">
                    [<a href={item.href} {...external}>{item.linkLabel ?? "Link"}</a>]
                  </span>
                </>
              ) : null}
            </p>
            <p className="date">{item.year}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <section id="about" className="profile" aria-labelledby="profile-heading">
        <div className="intro">
          <h1 id="profile-heading">{identity.name}</h1>
          <p className="meta">{identity.location}</p>
          <address>
            <ul className="links" aria-label="Contact and profiles">
              <li>
                <a href={`mailto:${identity.email}`}>{identity.email}</a>
              </li>
              <li>
                <a href={identity.cv} {...external}>
                  CV
                </a>
              </li>
              {identity.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...external}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
        <Image
          className="photo"
          src={identity.photo.src}
          alt={`Portrait of ${identity.name}`}
          width={identity.photo.width}
          height={identity.photo.height}
          loading="eager"
        />
        <div className="bio">
          {identity.bio.map((para) => (
            <p key={para.slice(0, 24)}>{emphasize(para)}</p>
          ))}
        </div>
      </section>

      <section id="interests" aria-labelledby="interests-heading">
        <h2 id="interests-heading">Research Interests</h2>
        <ul className="bullets">
          {researchInterests.map((item) => (
            <li key={item.term}>
              <span className="title">{item.term}:</span> {item.description}
            </li>
          ))}
        </ul>
      </section>

      <section id="publications" aria-labelledby="publications-heading">
        <h2 id="publications-heading">Publications</h2>
        {publicationGroups.map((group) => (
          <div key={group.label} className="pub-group">
            <h3 className="label">{group.label}</h3>
            <ul className="bullets pubs">
              {group.items.map((pub) => (
                <li key={pub.title}>
                  <article className="pub">
                    <h4 className="title">{pub.title}</h4>
                    <p className="authors">{emphasize(pub.authors)}</p>
                    <p>
                      <cite>{pub.venue}</cite>. {emphasize(pub.status)}.
                      {pub.preprint ? (
                        <>
                          {" "}
                          <span className="meta">
                            [<a href={pub.preprint.href} {...external}>
                              Preprint, {pub.preprint.source}
                            </a>]
                          </span>
                        </>
                      ) : null}
                    </p>
                    {pub.note ? <p className="note meta">{emphasize(pub.note)}</p> : null}
                  </article>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="education" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <ul className="entries">
          {education.map((item) => (
            <li key={item.institution}>
              <article className="entry">
                <header className="entry-head">
                  <h3>
                    <span className="title">{item.institution}</span>
                    <span className="meta">, {item.place}</span>
                  </h3>
                  {item.period ? <p className="date">{item.period}</p> : null}
                </header>
                <p className="role">{item.degree}</p>
                <Bullets items={item.bullets} />
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <ul className="entries">
          {experience.map((role) => (
            <li key={role.org}>
              <article className="entry">
                <header className="entry-head">
                  <h3>
                    <span className="title">
                      {role.orgHref ? (
                        <a href={role.orgHref} {...external}>
                          {role.org}
                        </a>
                      ) : (
                        role.org
                      )}
                    </span>
                    <span className="meta">, {role.place}</span>
                  </h3>
                  <p className="date">{role.period}</p>
                </header>
                {role.role ? <p className="role">{role.role}</p> : null}
                {role.bullets ? <Bullets items={role.bullets} /> : null}
                {role.groups?.map((group) => (
                  <div key={group.label}>
                    <h4 className="label">{group.label}</h4>
                    <Bullets items={group.bullets} />
                  </div>
                ))}
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <ul className="entries">
          {selectedProjects.map((project) => (
            <li key={project.slug}>
              <article className="entry">
                <header className="entry-head">
                  <h3 className="title">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="date">{project.period ?? project.year}</p>
                </header>
                <p className="role">
                  {project.facts.find((f) => f.term === "Stack")?.description ?? project.kind}
                </p>
                <Bullets items={[project.summary]} />
              </article>
            </li>
          ))}
        </ul>
        <p className="more meta">
          More on the <Link href="/projects">projects page</Link>, including my final-year
          ventilator and the Kathmandu Metropolitan City app.
        </p>
      </section>

      <section id="hackathons" aria-labelledby="hackathons-heading">
        <h2 id="hackathons-heading">Hackathons</h2>
        <Listings items={hackathons} />
      </section>

      <section id="awards" aria-labelledby="awards-heading">
        <h2 id="awards-heading">Awards</h2>
        <Listings items={awards} />
      </section>
    </>
  );
}
