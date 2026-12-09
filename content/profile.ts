/**
 * Portfolio profile content and identity.
 */

export const identity = {
  name: "Bibek Gyawali",
  summary:
    "I'm a software engineer at Kingsoft Tech in Kathmandu and an Electronics and Communication Engineering graduate of Tribhuvan University. My research is on LLM inference serving and memory systems: when predicting latency is worth its cost in request routing, and how DRAM refresh adds to tail latency. I'm preparing to apply for graduate study.",
  location: "Kathmandu, Nepal",
  email: "gyawali.b@outlook.com",
  /** PDF served from public/. Rebuild from ../CV and copy over when it changes. */
  cv: "/Bibek_Gyawali_CV.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/bibekgyawali2" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/bibek-gyawali/",
    },
  ],
};

export const researchInterests = [
  {
    term: "LLM inference",
    description:
      "Request routing and scheduling on heterogeneous GPU clusters; latency–cost trade-offs.",
  },
  {
    term: "Memory systems",
    description:
      "DRAM refresh and tail latency; memory bandwidth limits in LLM inference.",
  },
];

export const researchExperience = [
  {
    period: "Mar 2024 – Dec 2025",
    role: "Research Collaborator",
    institution:
      "Independent research with students from IOE Thapathali Campus, Tribhuvan University",
    body: [
      "*LLM request routing (first author).* Built a simulator of A100, H100 and A40 GPUs serving Llama-2-7B, calibrated to the Vidur simulator, and designed an adaptive router that uses a latency predictor only when its gain exceeds its cost. A learned predictor was up to 22.6% worse at p95 than simple rules on mixed GPUs; the adaptive router kept p95 within 5% of the best simple rule in 12 of 13 scenarios over 13,140 simulation runs.",
      "*DRAM refresh stalls.* Implemented cross-channel racing and per-request telemetry for DRAM in gem5 and Ramulator2. Racing removes 94% of the p99 latency added by refresh, versus 19–55% for routing, but adds 62–74% DRAM traffic and slows a bandwidth-bound workload by 20.5%.",
      "*Nepali tokenization.* Wrote a from-scratch BPE library for Nepali with byte-, syllable- and grapheme-level variants. Syllable-aware BPE keeps 99.91% of syllables whole (byte BPE: 97.40%) at no token cost.",
    ],
  },
];

export const credentials = {
  gpa: "",
  gradingScale: "",
  englishTest: "",
  englishTestDate: "",
  gre: "",
  greDate: "",
  supervisor: "",
  thesisUrl: "",
};

export const nav = [
  { label: "Projects", href: "/projects" },
  { label: "CV", href: "/Bibek_Gyawali_CV.pdf" },
];


export const education = [
  {
    period: "",
    degree: "Bachelor of Engineering, Electronics and Communication Engineering",
    institution: "Tribhuvan University, Kathmandu",
    body: [
      "Final-year project: [Low-cost automated ventilator with real-time patient monitoring](/projects/ventilator).",
      "Designed a closed-loop PID controller in embedded C to regulate airway pressure, and integrated sensors to monitor SpO₂, heart rate, and body temperature.",
    ],
    note: "",
  },
];

export const experience = {
  preamble: "",
  roles: [
    {
      period: "Dec 2025 – present",
      role: "Software Engineer",
      institution: "Kingsoft Tech, Kathmandu",
      institutionHref: "https://www.linkedin.com/company/kingsoft-tech/",
      logo: "/logos/kingsoft.png",
      body: [
        "Develop the backend of a production AI assistant with automatic failover across LLM providers.",
        "Profile API latency with Django middleware that flags slow or duplicate queries.",
        "Remove N+1 query bottlenecks with SQL batching, Redis caching, and Celery workers.",
        "Track per-step latency, token use, and cost, and cap spend with per-user limits.",
      ],
      note: "",
    },
    {
      period: "Nov 2022 – Feb 2024",
      role: "Mobile Application Developer",
      institution: "CellApp, Kathmandu",
      institutionHref: "https://www.linkedin.com/company/smartpalika/",
      logo: "/logos/cellapp.png",
      body: [
        "Shipped Flutter apps for 15+ municipalities, including [Kathmandu Metropolitan City](/projects/kathmandu-metropolitan-app).",
        "Developed [Kirana Pasal](https://play.google.com/store/apps/details?id=co.cellapp.kirana), a retail inventory and billing app used by 1,000+ businesses.",
        "Demonstrated the apps at municipal offices and turned staff feedback into updates.",
      ],
      note: "",
    },
  ],
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  logo: string;
  href?: string;
};

export const hackathons: Certification[] = [
  {
    title: "Frogtoberfest 2026: Top 5 Team",
    issuer: "Leapfrog Open Source",
    year: "2026",
    logo: "/logos/leapfrog.png",
    href: "https://drive.google.com/file/d/1wiLpL9T0wBudc2poq4hpaQK66zY3QbMN/view?usp=sharing",
  },
  {
    title: "AMD Developer Hackathon: ACT III",
    issuer: "lablab.ai · Certificate of completion",
    year: "2026",
    logo: "/logos/amd.svg",
    href: "https://lablab.build/u/@gyawalibibek0262697/ai-hackathons/amd-developer-hackathon-act-iii/certificate",
  },
  {
    title: "Vultr: Agent Rush Hackathon",
    issuer: "lablab.ai · Certificate of completion",
    year: "2026",
    logo: "/logos/vultr.png",
    href: "https://lablab.build/u/@gyawalibibek0262697/ai-hackathons/vultr-hackathon/certificate",
  },
];

export const certifications: Certification[] = [
  {
    title: "Award of Excellence",
    issuer: "CellApp",
    year: "2023",
    logo: "/logos/smartpalika.png",
    href: "https://photos.app.goo.gl/HtS4yb6dif8EADu28",
  },
];

export type Publication = {
  year: string;
  title: string;
  authors: string;
  venue: string;
  status: string;
  href?: string;
  body?: string[];
};

export const publications: Publication[] = [
  {
    year: "2026",
    title: "When is prediction worth its cost? Adaptive request routing for large language model inference",
    authors: "*Gyawali, B.*, & Katwal, S.",
    venue: "Proceedings of the 19th IOE Graduate Conference, Institute of Engineering, Tribhuvan University",
    status: "In press · presented November 27, 2026, Pokhara",
    href: "https://ioegc.ioepas.edu.np/19ioegc/verify/IOE19-PART--79BF-BB72-7E8B",
    body: [
      "Companion [interactive GPU-cluster simulator](https://bibekgyawali2.github.io/adaptive-llm-simulation/) comparing request routers across A100, H100, and A40 GPUs calibrated to Vidur with Azure LLM traces.",
    ],
  },
  {
    year: "2026",
    title: "Efficiency over scale: A lightweight approach to Nepali automatic speech recognition",
    authors: "Parajuli, S., Katwal, S., Poudyal, S., Shakya, S., & *Gyawali, B.*",
    venue: "International Journal on Engineering Technology (InJET)",
    status: "In press",
  },
  {
    year: "2026",
    title: "Marginal-utility akshara inventories for Nepali BPE under a fixed vocabulary budget",
    authors: "Katwal, S., *Gyawali, B.*, Gyawali, N., Poudel, P., & Parajuli, S.",
    venue: "Proceedings of the 7th International Conference on Advances in Information Communication Technology and Computing (AICTC-2027), Springer",
    status: "Accepted · oral presentation",
  },
  {
    year: "2026",
    title: "Racing versus routing for hiding DRAM refresh stalls with cross-channel replicas",
    authors: "Katwal, S., *Gyawali, B.*, Parajuli, S., & Shrestha, S.",
    venue: "Integration, the VLSI Journal (Elsevier)",
    status: "Under review · preprint",
    href: "https://ssrn.com/abstract=7537683",
  },
];

export const referees: { term: string; description: string }[] = [];
