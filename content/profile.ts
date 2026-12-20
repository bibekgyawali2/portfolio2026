/**
 * Homepage content. Wording follows ../CV/Bibek_Gyawali_CV.tex; see CLAUDE.md.
 *
 * In strings, *text* renders bold and [label](url) renders a link.
 */

export const identity = {
  name: "Bibek Gyawali",
  location: "Kathmandu, Nepal",
  email: "gyawali.b@outlook.com",
  /** PDF served from public/. Rebuild from ../CV and copy over when it changes. */
  cv: "/Bibek_Gyawali_CV.pdf",
  /** Head-and-shoulders crop, 4:5, served from public/. */
  photo: { src: "/bibek-gyawali.jpg", width: 480, height: 600 },
  links: [
    { label: "GitHub", href: "https://github.com/bibekgyawali2" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bibek-gyawali/" },
  ],
  bio: [
    "Software engineer at Kingsoft Tech, Kathmandu, and Electronics and Communication Engineering graduate of Himalaya College of Engineering, Tribhuvan University. I am applying for research-based graduate study in *LLM inference* and *high-performance computing* on GPUs.",
  ],
};

export const nav = [
  { label: "Profile", href: "/#about" },
  { label: "Publications", href: "/#publications" },
  { label: "Education", href: "/#education" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Hackathons", href: "/#hackathons" },
];

export const researchInterests = [
  {
    term: "LLM inference",
    description: "request routing, scheduling, and latency–cost trade-offs on GPU clusters",
  },
  {
    term: "High-performance computing",
    description: "parallel and distributed GPU computing for large AI workloads",
  },
];

export type Publication = {
  title: string;
  /** *Name* marks the site owner, rendered bold. */
  authors: string;
  venue: string;
  /** Status and any links, after the venue. */
  status: string;
  /** Optional extra line under the entry. */
  note?: string;
  /**
   * Preprint link (a doi.org URL when there is a DOI) and where it is hosted.
   * Only add one the user has given; ResearchGate refuses automated fetches.
   */
  preprint?: { href: string; source: string };
};

const journalArticles: Publication[] = [
  {
    title: "Efficiency Over Scale: A Lightweight Approach to Nepali Automatic Speech Recognition",
    authors: "Sangam Parajuli, Saurav Katwal, Shaswot Poudyal, Shreejay Shakya, *Bibek Gyawali*",
    venue: "International Journal on Engineering Technology (InJET)",
    status: "In press",
    preprint: { href: "https://doi.org/10.13140/RG.2.2.33145.63849", source: "ResearchGate" },
  },
];

/** In press before accepted, as in the CV. */
const conferencePapers: Publication[] = [
  {
    title: "When Is Prediction Worth Its Cost? Adaptive Request Routing for Large Language Model Inference",
    authors: "*Bibek Gyawali*, Saurav Katwal",
    venue: "Proceedings of the 19th IOE Graduate Conference, Institute of Engineering, Tribhuvan University",
    status:
      "In press. [Presented](https://ioegc.ioepas.edu.np/19ioegc/verify/IOE19-PART--79BF-BB72-7E8B) in Pokhara, Nepal, on November 27, 2026",
    preprint: {
      href: "https://www.researchgate.net/publication/419255275_When_Is_Prediction_Worth_Its_Cost_Adaptive_Request_Routing_for_Large_Language_Model_Inference",
      source: "ResearchGate",
    },
    note: "An [interactive browser version](https://bibekgyawali2.github.io/adaptive-llm-simulation/) of the paper’s simulator replays its scenarios with five routers. It uses a stand-in for the trained model, so its numbers differ from the paper’s.",
  },
  {
    title: "Marginal-Utility Akshara Inventories for Nepali BPE Under a Fixed Vocabulary Budget",
    authors: "Saurav Katwal, *Bibek Gyawali*, Nutan Gyawali, Prawesh Poudel, Sangam Parajuli",
    venue:
      "Proceedings of the 7th International Conference on Advances in Information Communication Technology and Computing (AICTC-2027), Springer",
    status: "Accepted for oral presentation",
    preprint: {
      href: "https://www.researchgate.net/publication/419254966_Marginal-Utility_Akshara_Inventories_for_Nepali_BPE_under_a_Fixed_Vocabulary_Budget",
      source: "ResearchGate",
    },
  },
];

const underReview: Publication[] = [
  {
    title:
      "Quantize, Don’t Evict: Memory-Matched KV Cache Compression and Fused 4-Bit Decoding on a Small GPU",
    authors: "Saurav Katwal, *Bibek Gyawali*, Nutan Gyawali, Prawesh Poudel, Sudin Shrestha",
    venue: "IATMSI 2027",
    status: "Under review",
  },
  {
    title: "Racing Versus Routing for Hiding DRAM Refresh Stalls with Cross-Channel Replicas",
    authors: "Saurav Katwal, *Bibek Gyawali*, Sangam Parajuli, Sudin Shrestha",
    venue: "Integration, the VLSI Journal",
    status: "Under review",
    preprint: { href: "https://doi.org/10.2139/ssrn.7537683", source: "SSRN" },
  },
];

/** Grouped by status, as in the CV. */
export const publicationGroups = [
  { label: "Journal articles", items: journalArticles },
  { label: "Conference papers", items: conferencePapers },
  { label: "Under review", items: underReview },
];

export type Role = {
  org: string;
  orgHref?: string;
  place: string;
  /** Job title, shown under the organization. Omit to show none. */
  role?: string;
  period: string;
  bullets?: string[];
  /** Labelled groups of bullets, one per research project. */
  groups?: { label: string; bullets: string[] }[];
};

/** Reverse chronological; research sits between the two jobs, as in the CV. */
export const experience: Role[] = [
  {
    org: "Kingsoft Tech",
    orgHref: "https://www.linkedin.com/company/kingsoft-tech/",
    place: "Kathmandu, Nepal",
    role: "Software Engineer",
    period: "December 2025 – Present",
    bullets: [
      "Own the backend of a production AI assistant, from safety checks and retrieval to streaming failover.",
      "Profile API latency with Django middleware that flags slow or duplicate queries.",
      "Reduce database load by batching queries, caching results, and merging identical concurrent requests.",
      "Track latency, token use, and cost at each step, and cap spending with per-user limits.",
    ],
  },
  {
    org: "Independent research",
    place: "Kathmandu, Nepal",
    period: "March 2024 – December 2025",
    groups: [
      {
        label: "LLM request routing (first author)",
        bullets: [
          "Built a simulator of A100, H100, and A40 GPUs serving Llama-2-7B, calibrated to the Vidur simulator.",
          "Designed an adaptive router that predicts latency only when the expected benefit outweighs the cost.",
          "Found that a learned predictor had up to 22.6% higher p95 latency than simple rules on mixed GPUs.",
          "Showed the adaptive router stays within about 5% of the best simple rule’s p95 in 12 of 13 scenarios.",
        ],
      },
      {
        label: "DRAM refresh stalls",
        bullets: [
          "Implemented cross-channel racing and per-request telemetry for DRAM in gem5 and Ramulator2.",
          "Showed that racing removes 94% of the p99 latency added by refresh, versus 19–55% for routing.",
          "Found that racing raises DRAM traffic by 62–74% and slows a bandwidth-bound workload by 20.5%.",
        ],
      },
      {
        label: "Nepali tokenization",
        bullets: [
          "Wrote a BPE tokenizer for Nepali from scratch that works with bytes, syllables, or characters.",
          "Showed that syllable-aware BPE keeps 99.91% of syllables whole, versus 97.40% for byte-level BPE.",
        ],
      },
    ],
  },
  {
    org: "CellApp",
    orgHref: "https://www.linkedin.com/company/smartpalika/",
    place: "Kathmandu, Nepal",
    role: "Mobile Application Developer",
    period: "November 2022 – February 2024",
    bullets: [
      "Shipped Flutter apps for 15+ municipalities across Nepal.",
      "Co-developed the official [Kathmandu Metropolitan City app](/projects/kathmandu-metropolitan-app).",
      "Developed [Kirana Pasal](https://play.google.com/store/apps/details?id=co.cellapp.kirana), a retail inventory and billing app used by 1,000+ businesses.",
      "Presented the apps to municipal staff and updated them based on feedback.",
    ],
  },
];

export const education = [
  {
    institution: "Himalaya College of Engineering, Tribhuvan University",
    place: "Lalitpur, Nepal",
    /** Left blank on purpose; ask the user before filling it in (see CLAUDE.md). */
    period: "",
    degree: "Bachelor of Engineering in Electronics and Communication Engineering",
    bullets: [
      "*Final-year project:* [Low-Cost Automated Ventilator with Real-Time Patient Monitoring](/projects/ventilator)",
      "Designed a closed-loop PID controller in embedded C to regulate airway pressure, and integrated sensors to monitor SpO₂, heart rate, and body temperature.",
    ],
  },
];

export type Listing = {
  title: string;
  detail: string;
  year: string;
  href?: string;
  linkLabel?: string;
};

export const hackathons: Listing[] = [
  {
    title: "Top 5 Team",
    detail: "Frogtoberfest Hackathon, Leapfrog Open Source",
    year: "2026",
    href: "https://frogtoberfest.lftechnology.com/#finalists",
    linkLabel: "Finalists",
  },
  {
    title: "AMD Developer Hackathon: ACT III",
    detail: "lablab.ai, certificate of completion",
    year: "2026",
    href: "https://lablab.build/u/@gyawalibibek0262697/ai-hackathons/amd-developer-hackathon-act-iii/certificate",
    linkLabel: "Certificate",
  },
  {
    title: "Vultr Agent Rush Hackathon",
    detail: "lablab.ai, certificate of completion",
    year: "2026",
    href: "https://lablab.build/u/@gyawalibibek0262697/ai-hackathons/vultr-hackathon/certificate",
    linkLabel: "Certificate",
  },
];

export const awards: Listing[] = [
  {
    title: "Award of Excellence",
    detail: "CellApp",
    year: "2023",
    href: "https://photos.app.goo.gl/HtS4yb6dif8EADu28",
    linkLabel: "Photo",
  },
];
