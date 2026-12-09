import { certifications, identity } from "./profile";
import type { Project } from "./projects";

export const site = {
  /** Canonical origin, no trailing slash. Everything else derives from it. */
  url: "https://bibekgyawali.com.np",
  name: identity.name,
  /** Shown as the browser tab title on the front page, and in search results. */
  title: `${identity.name} | LLM Inference and Memory Systems`,
  description:
    "Bibek Gyawali is a software engineer in Kathmandu, Nepal, and an Electronics and Communication Engineering graduate of Tribhuvan University. His research is on LLM inference serving and memory systems.",
  locale: "en_US",
  keywords: [
    "Bibek Gyawali",
    "LLM Inference",
    "Request Routing",
    "Heterogeneous GPU Clusters",
    "Memory Systems",
    "DRAM Refresh",
    "Tail Latency",
    "gem5",
    "Ramulator2",
    "Nepali Speech Recognition",
    "Nepali Tokenization",
    "Software Engineer",
    "Electronics and Communication Engineering",
    "Tribhuvan University",
    "Kathmandu",
    "Nepal",
    "NoveltyAxis",
  ],
};

/**
 * Structured data for Google, Bing, and AI search engines.
 * Declares Person entity with credentials, education, and social links.
 */
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: identity.name,
  givenName: "Bibek",
  familyName: "Gyawali",
  url: site.url,
  image: `${site.url}/og.png`,
  email: `mailto:${identity.email}`,
  jobTitle: "Software Engineer",
  description: site.description,
  gender: "https://schema.org/Male",
  nationality: {
    "@type": "Country",
    name: "Nepal",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Tribhuvan University, Institute of Engineering",
    sameAs: "https://tu.edu.np",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
  },
  worksFor: [
    {
      "@type": "Organization",
      name: "Kingsoft Tech",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
    },
  ],
  hasCredential: certifications.map((cert) => ({
    "@type": "EducationalOccupationalCredential",
    name: cert.title,
    credentialCategory: "certificate",
    recognizedBy: {
      "@type": "Organization",
      name: cert.issuer,
    },
    ...(cert.href ? { url: cert.href } : {}),
  })),
  knowsAbout: [
    "LLM Inference",
    "Request Routing",
    "Memory Systems",
    "DRAM",
    "Computer Architecture",
    "gem5",
    "Electronics and Communication Engineering",
    "Embedded Systems",
    "PID Control",
    "Rust",
    "Python",
    "Django",
  ],
  sameAs: [
    ...identity.links.map((link) => link.href),
    "https://www.coursera.org/account/accomplishments/verify/ENQCHQ9R2U39",
  ],
};

/** WebSite schema for search engine identification */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: "Bibek Gyawali",
  alternateName: "Bibek Gyawali Portfolio",
  url: site.url,
  description: site.description,
  inLanguage: "en-US",
  publisher: {
    "@id": `${site.url}/#person`,
  },
};

/** ProfilePage schema for personal portfolios and expert profiles */
export const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${site.url}/#webpage`,
  url: site.url,
  name: site.title,
  description: site.description,
  isPartOf: {
    "@id": `${site.url}/#website`,
  },
  about: {
    "@id": `${site.url}/#person`,
  },
  mainEntity: {
    "@id": `${site.url}/#person`,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${site.url}/og.png`,
    width: "1200",
    height: "630",
  },
  dateCreated: "2024-01-01",
  dateModified: "2026-12-09",
};

/** Combined Schema.org @graph for Root Layout */
export const rootSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [personSchema, websiteSchema, profilePageSchema],
};

/** Generates BreadcrumbList schema for enhanced SERP navigation */
export function createBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      let resolvedUrl = item.url;
      if (!resolvedUrl.startsWith("http")) {
        resolvedUrl =
          resolvedUrl === "/" || resolvedUrl === ""
            ? site.url
            : `${site.url}${resolvedUrl.startsWith("/") ? resolvedUrl : `/${resolvedUrl}`}`;
      }
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: resolvedUrl,
      };
    }),
  };
}

/** Generates detailed CreativeWork/SoftwareApplication schema for a project */
export function createProjectSchema(project: Project) {
  const isSoftware =
    project.kind !== "BE final-year project" &&
    project.kind !== "Research project";

  const base = {
    "@context": "https://schema.org",
    "@type": isSoftware ? "SoftwareApplication" : "CreativeWork",
    name: project.title,
    headline: project.title,
    description: project.summary,
    url: `${site.url}/projects/${project.slug}`,
    image: `${site.url}/og.png`,
    author: {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: identity.name,
      url: site.url,
    },
    publisher: {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: identity.name,
    },
    datePublished: `${project.year}-01-01`,
    inLanguage: "en-US",
    keywords: [
      project.kind,
      ...project.facts.map((fact) => fact.description),
    ].join(", "),
    ...(project.repo ? { codeRepository: project.repo } : {}),
    ...(project.demo
      ? {
          installUrl: project.demo,
          sameAs: project.demo,
        }
      : {}),
  };

  if (isSoftware) {
    return {
      ...base,
      applicationCategory:
        project.kind === "Mobile app"
          ? "GovernmentApplication"
          : project.kind.includes("Research")
          ? "ResearchApplication"
          : "BusinessApplication",
      operatingSystem: "Android, iOS, Web",
    };
  }

  return base;
}
