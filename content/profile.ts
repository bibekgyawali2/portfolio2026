/**
 * Portfolio profile content and identity.
 */

export const identity = {
  name: "Bibek Gyawali",
  summary:
    "Electronics and communication engineer researching efficient computing for machine learning. Four manuscripts in 2026, one as first author. Software engineer in industry, with municipal apps rolled out to 15+ local governments and a retail platform deployed to 1,000+ businesses in Nepal.",
  location: "Kathmandu, Nepal",
  email: "gyawali.b@outlook.com",
  links: [
    { label: "GitHub", href: "https://github.com/bibekgyawali2" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/bibek-gyawali-433642236/",
    },
  ],
};

export const researchInterests = [
  {
    term: "Memory systems",
    description: "Hiding DRAM refresh stalls and other memory latency.",
  },
  {
    term: "LLM inference serving",
    description: "Deciding when cost prediction pays off, and routing requests by cost and quality.",
  },
  {
    term: "Low-resource language technology",
    description: "Small speech and tokenization models for languages such as Nepali that run on limited compute.",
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
];


export const education = [
  {
    period: "2017–2022",
    degree: "B.E. Electronics and Communication Engineering",
    institution: "Tribhuvan University, Kathmandu",
    note: "Relevant coursework: Digital Signal Processing, Control Systems, Microprocessor and Embedded Systems, Probability and Statistics, Instrumentation Systems.",
  },
];

export const experience = {
  preamble: "",
  roles: [
    {
      period: "Dec 2025 – present",
      role: "Software Engineer",
      institution: "Kingsoft Tech Pvt. Ltd., Kathmandu",
      institutionHref: "https://www.linkedin.com/company/kingsoft-tech/",
      logo: "/logos/kingsoft.png",
      body: [
        "Built features across the Django backend, React web app and Flutter mobile app.",
        "Sped up slow Django REST API endpoints with query tuning, caching and smaller payloads.",
        "Structured the Flutter app into feature modules, separating UI, business logic and data access.",
        "Set up GitHub Actions CI/CD pipelines that run tests and automate iOS and Android releases.",
      ],
      note: "",
    },
    {
      period: "Mar 2024 – Nov 2025",
      role: "Independent Researcher",
      institution: "With S. Katwal and co-authors, Kathmandu",
      institutionHref: "",
      logo: "",
      body: [
        "Researched Nepali tokenization (marginal-utility BPE vocabularies) and DRAM refresh, leading to the 2026 manuscripts.",
      ],
      note: "",
    },
    {
      period: "Nov 2022 – Feb 2024",
      role: "Mobile Application Developer",
      institution: "CellApp / SmartPalika, Kathmandu",
      institutionHref: "https://www.linkedin.com/company/smartpalika/",
      logo: "/logos/cellapp.png",
      body: [
        "Rolled out municipal service apps to 15+ local governments across Nepal, including the official Kathmandu Metropolitan City app.",
        "Developed Kirana Pasal, a SaaS retail platform for inventory, billing and analytics deployed to 1,000+ businesses, and Narmin Calendar, a scheduling tool for rural local governments.",
        "Added local database storage in Flutter so apps kept working offline on unreliable rural networks.",
        "Managed releases of all apps to the Google Play Store and Apple App Store.",
      ],
      note: "",
    },
  ],
};

export const skills = [
  {
    term: "Languages",
    description: "Python, Rust, C/C++, Dart, JavaScript/TypeScript",
  },
  {
    term: "ML & Deep Learning",
    description:
      "PyTorch, TensorFlow/Keras, Hugging Face, scikit-learn, NumPy, pandas, Matplotlib",
  },
  {
    term: "Embedded & Control",
    description:
      "Arduino (embedded C/C++), PID control",
  },
  {
    term: "Frameworks & Tools",
    description: "Django, React, Next.js, Flutter, Axum, PostgreSQL, Docker, AWS, Git, GitHub Actions",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  logo: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    title: "Frogtoberfest 2026 Hackathon: Top 5 Team",
    issuer: "Leapfrog Open Source",
    year: "2026",
    logo: "/logos/leapfrog.png",
    href: "https://drive.google.com/file/d/1wiLpL9T0wBudc2poq4hpaQK66zY3QbMN/view?usp=sharing",
  },
  {
    title: "AMD Developer Hackathon: ACT III",
    issuer: "lablab.ai",
    year: "2026",
    logo: "/logos/amd.svg",
    href: "https://lablab.build/u/@gyawalibibek0262697/ai-hackathons/amd-developer-hackathon-act-iii/certificate",
  },
  {
    title: "Vultr: Agent Rush Hackathon",
    issuer: "lablab.ai",
    year: "2026",
    logo: "/logos/vultr.png",
    href: "https://lablab.build/u/@gyawalibibek0262697/ai-hackathons/vultr-hackathon/certificate",
  },
  {
    title: "Award of Excellence",
    issuer: "CellApp",
    year: "2023",
    logo: "/logos/smartpalika.png",
    href: "https://photos.app.goo.gl/HtS4yb6dif8EADu28",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    year: "2023",
    logo: "/logos/deeplearning-ai.png",
    href: "https://www.coursera.org/account/accomplishments/verify/ENQCHQ9R2U39",
  },
];

export type Publication = {
  year: string;
  title: string;
  authors: string;
  venue: string;
  status: string;
  href?: string;
};

export const publications: Publication[] = [
  {
    year: "2026",
    title: "When is prediction worth its cost? Adaptive request routing for large language model inference",
    authors: "*Gyawali, B.*, & Katwal, S.",
    venue: "Proceedings of the 19th IOE Graduate Conference, Institute of Engineering, Tribhuvan University",
    status: "In press · presented November 27, 2026, Pokhara",
    href: "https://ioegc.ioepas.edu.np/19ioegc/verify/IOE19-PART--79BF-BB72-7E8B",
  },
  {
    year: "2026",
    title: "Efficiency over scale: A lightweight approach to Nepali automatic speech recognition",
    authors: "Parajuli, S., Katwal, S., Poudyal, S., Shakya, S., & *Gyawali, B.*",
    venue: "International Journal on Engineering Technology (InJET), 4(1)",
    status: "In press",
  },
  {
    year: "2026",
    title: "Marginal-utility akshara inventories for Nepali BPE under a fixed vocabulary budget",
    authors: "Katwal, S., *Gyawali, B.*, Gyawali, N., Poudel, P., & Parajuli, S.",
    venue: "Proceedings of AICTC-2027 (Springer)",
    status: "In press · accepted for oral presentation",
  },
  {
    year: "2026",
    title: "Racing versus routing for hiding DRAM refresh stalls with cross-channel replicas",
    authors: "Katwal, S., *Gyawali, B.*, Parajuli, S., & Shrestha, S.",
    venue: "Integration, the VLSI Journal (Elsevier)",
    status: "Under review",
  },
];

export const languages = [
  { term: "English", description: "IELTS Academic (2026): 7.0 overall (Listening 7.5, Reading 7.0, Writing 6.0, Speaking 6.5)" },
  { term: "Nepali", description: "Native" },
];

export const awards = [
  {
    term: "2023",
    description: "Award of Excellence, CellApp / SmartPalika",
  },
  {
    term: "2023",
    description:
      "Supervised Machine Learning: Regression and Classification | DeepLearning.AI (Coursera)",
  },
];

export const referees: { term: string; description: string }[] = [];
