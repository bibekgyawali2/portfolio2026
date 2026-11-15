/**
 * Portfolio profile content and identity.
 */

export const identity = {
  name: "Bibek Gyawali",
  summary:
    "Electronics and Communication Engineering graduate, Tribhuvan University. Embedded control, instrumentation and signal processing, with three years building production software.",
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
    period: "2018–2023",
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
      institution: "Kingsoft, Kathmandu",
      institutionHref: "https://www.linkedin.com/company/kingsoft-tech/",
      logo: "/logos/kingsoft.png",
      body: [
        "Built and shipped full-stack features across the Django backend, React web app and Flutter mobile app, taking each from API to release on web, iOS and Android.",
        "Profiled slow Django REST API endpoints and sped them up by tuning database queries, caching repeated responses and trimming response payloads.",
        "Restructured the Flutter app into self-contained feature modules using the BLoC pattern, separating UI from business logic so each feature can be built and tested on its own.",
        "Set up GitHub Actions CI/CD to run unit and integration tests and ship iOS and Android releases automatically.",
        "Reviewed teammates' code and worked with product, design and QA to scope features and fix production issues across web and mobile releases.",
      ],
      note: "",
    },
    {
      period: "Nov 2022 – Mar 2024",
      role: "Mobile Application Developer",
      institution: "CellApp / SmartPalika, Kathmandu",
      institutionHref: "https://www.linkedin.com/company/smartpalika/",
      logo: "/logos/cellapp.png",
      body: [
        "Built and rolled out municipal service apps adopted by 15+ local governments across Nepal, and presented them to municipal officials during rollout.",
        "Developed Kirana Pasal, a SaaS platform for inventory, billing and analytics used by 1,000+ retail businesses, and Narmin Calendar, a scheduling tool for rural local governments.",
        "Integrated payment gateways so users could pay inside the apps, and published and maintained all apps on the Google Play Store and Apple App Store.",
        "Added offline storage in Flutter (Hive, sqflite) alongside a Dio networking layer, so apps kept working on the unreliable networks common in rural municipalities.",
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
    term: "Machine Learning & AI",
    description:
      "PyTorch, scikit-learn, NumPy, Pandas, Matplotlib, Keras",
  },
  {
    term: "Embedded & Hardware",
    description:
      "Arduino (embedded C/C++), PID control, sensor integration (I²C, analogue)",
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
    issuer: "CellApp / SmartPalika",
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
    title: "Efficiency Over Scale: A Lightweight Approach to Nepali Automatic Speech Recognition",
    authors: "Parajuli, S., Katwal, S., Poudyal, S., Shakya, S., *Gyawali, B.*",
    venue: "International Journal on Engineering Technology (InJET), Vol. 4, No. 1",
    status: "Accepted, in press",
  },
  {
    year: "2026",
    title: "Where Should a Small Code Model Put Its Summaries? A Controlled Study of Scope-Aligned Summary Tokens Retrofitted onto Gemma 4 E2B",
    authors: "Katwal, S., *Gyawali, B.*",
    venue: "Google DeepMind Gemma 4 Developer Agent Paper Track (Kaggle)",
    status: "Research writeup",
    href: "https://doi.org/10.34740/kaggle/w/122709",
  },
  {
    year: "2026",
    title: "Racing Versus Routing for Hiding DRAM Refresh Stalls with Cross-Channel Replicas",
    authors: "Katwal, S., Parajuli, S., Shrestha, S., *Gyawali, B.*",
    venue: "Integration, the VLSI Journal (Elsevier)",
    status: "Under review · preprint on SSRN",
    href: "https://doi.org/10.2139/ssrn.7537683",
  },
];

export const languages = [
  { term: "English", description: "Professional proficiency" },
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
