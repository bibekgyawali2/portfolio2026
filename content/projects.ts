export type Project = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  /** One line, used in lists. */
  summary: string;
  /** Opening line on the project's own page. */
  lede: string;
  facts: { term: string; description: string }[];
  repo?: string;
  /** Assessment, for work that carries one. */
  grade?: string;
  /** Condensed bullets for the CV page; falls back to `summary`. */
  cv?: string[];
  /** Optional link to a running deployment or app store. */
  demo?: string;
  demoLabel?: string;
  sections: { heading: string; body: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "noveltyaxis",
    title: "NoveltyAxis: Autonomous Research Idea & Prior Art Discovery Platform",
    year: "2026",
    kind: "Research intelligence & AI systems",
    demo: "https://noveltyaxis.com/",
    demoLabel: "Live platform (noveltyaxis.com)",
    cv: [
      "Architected and deployed an autonomous research intelligence platform serving academics and researchers at noveltyaxis.com.",
      "Engineered an autonomous multi-hop agent loop in Rust querying arXiv, OpenAlex, Semantic Scholar, and Crossref APIs with deterministic citation verification.",
      "Built automated pre-submission manuscript auditing with quote-backed issue extraction, reference integrity checking, and SCImago quartile journal recommendations.",
    ],
    summary:
      "Autonomous scholarly research intelligence platform that investigates research ideas, maps literature across open academic registries, and audits pre-submission manuscripts.",
    lede: "An end-to-end research intelligence platform built in Rust and Next.js that validates novel research ideas against published literature, conducts automated pre-submission paper reviews with line-by-line evidence, and verifies citation integrity without LLM hallucination.",
    facts: [
      {
        term: "Live platform",
        description: "https://noveltyaxis.com/",
      },
      {
        term: "Architecture",
        description: "Single native Rust binary serving embedded Next.js static export",
      },
      {
        term: "Literature sources",
        description: "arXiv, OpenAlex, Semantic Scholar, Crossref",
      },
      {
        term: "Core engines",
        description: "Prior art mapping, novelty falsification, pre-submission review, citation validation",
      },
      {
        term: "Persistence",
        description: "PostgreSQL with multi-user workspace isolation and SaaS billing",
      },
    ],
    sections: [
      {
        heading: "Background & Research Problem",
        body: [
          "Academic researchers, doctoral candidates, and R&D engineers frequently spend months developing a hypothesis only to discover late in peer review that closely related prior art already exists, or face desk rejections due to missed literature, flawed reference lists, or unsubstantiated claims. Conventional generative AI tools exacerbate these risks by hallucinating citations, inventing publication volumes, and offering falsely reassuring verdicts that fail under standard academic scrutiny.",
          "NoveltyAxis was designed to provide checkable, evidence-backed research assessments before authors invest significant time or submit papers to peer-reviewed venues. The live platform is available at [noveltyaxis.com](https://noveltyaxis.com/), delivering verifiable research intelligence without relying on ungrounded language model intuition.",
        ],
      },
      {
        heading: "Core Capabilities & Evidence Ledger",
        body: [
          "The platform delivers three specialized research verification workflows: an autonomous *Idea Check* that investigates published literature, an automated pre-submission *Paper Review*, and a deterministic *Reference Checker*.",
          "The *Idea Check* workflow formalizes raw hypotheses into structured research questions, constructs multi-hop queries across arXiv, OpenAlex, Semantic Scholar, and Crossref, and rigorously tests for overlap. Unlike standard summarizers, every claim labelled as evidence must quote a retrieved paper verbatim, and the system actively seeks to disprove the user's premise to reveal latent confounding factors and genuine research gaps.",
          "The pre-submission *Paper Review* evaluates unpublished draft manuscripts. It extracts actionable improvements paired directly with line quotes from the draft, performs dual independent reviewer rubric scoring, and maps prospective publication venues against SCImago Journal Rank (SJR) quartiles (Q1 to unranked).",
          "The standalone *Reference Checker* validates bibliography entries against public DOIs and registry records in Crossref, OpenAlex, and arXiv. It flags retracted papers, non-existent DOIs, and discrepant author lists deterministically without invoking language models, eliminating hallucination entirely.",
        ],
      },
      {
        heading: "Systems Engineering & Full-Stack Implementation",
        body: [
          "To ensure minimal hosting footprint and low operational latency, the entire backend is compiled into a single self-contained native binary written in Rust. The Rust runtime manages multi-phase asynchronous agent loops, literature rate limits, token budgets, PostgreSQL persistence, and session authentication.",
          "The web interface is built with Next.js and TypeScript, styled with Tailwind CSS, and compiled to an optimized static export served directly by the Rust web server. This unified architecture enables seamless switching between hosted SaaS execution at [noveltyaxis.com](https://noveltyaxis.com/) and offline local CLI investigations using local model endpoints.",
        ],
      },
    ],
  },
  {
    slug: "ventilator",
    title: "Low-cost automated ventilator",
    year: "2021",
    kind: "Undergraduate thesis",
    grade: "76/100",
    repo: "",
    cv: [
      "Prototyped a closed-loop ventilator with Arduino PID pressure control.",
      "Integrated differential pressure and SpO₂ sensors for real-time feedback.",
      "Built a patient monitoring interface with live waveform telemetry.",
    ],
    summary:
      "A closed-loop bag-valve mask ventilator with real-time airway pressure regulation and live patient waveform telemetry.",
    lede: "An automated emergency ventilator prototyping closed-loop PID control in embedded C, with continuous airway pressure and SpO₂ telemetry on an Arduino platform.",
    facts: [
      { term: "Control", description: "PID loop in embedded C on Arduino" },
      {
        term: "Sensing",
        description: "MAX30100 (SpO₂, heart rate), MPX5010 (differential pressure), LM35 (temperature)",
      },
      { term: "Interfaces", description: "I²C and analog acquisition" },
      // { term: "Assessed", description: "76/100" },
    ],
    sections: [
      {
        heading: "Background & Objectives",
        body: [
          "Commercial ventilators in Nepal are primarily imported, costly to maintain, and difficult to service outside major tertiary hospitals. This project investigated whether core mechanical ventilation functions, specifically regulated tidal volume and pressure control, could be delivered using accessible, locally replaceable electromechanical and sensor components.",
        ],
      },
      {
        heading: "System Architecture & Control",
        body: [
          "The mechanical system automates compression of a standard bag-valve mask (BVM) using a motor-driven mechanical actuator. Because a pneumatic reservoir exhibits non-linear resistance over its stroke and varies with patient lung compliance, open-loop timed actuation delivers inconsistent volumes across changing airway states.",
          "To stabilize delivery, the system implements closed-loop PID control. An MPX5010 differential pressure sensor continuously samples airway pressure to modulate actuator displacement and rate set-points. A MAX30100 sensor provides pulse oximetry (SpO₂) and heart rate over I²C, while an LM35 analog sensor measures circuit temperature. Sampling routines execute within the primary control loop to enable dynamic cycle interruption upon overpressure detection.",
          "A companion monitoring interface parses serial telemetry to display real-time airway pressure curves, respiration rate, and patient vitals for visual inspection.",
        ],
      },
    ],
  },
  {
    slug: "kathmandu-metropolitan-app",
    title: "Kathmandu Metropolitan City digital governance platform",
    year: "2023",
    kind: "Civic technology",
    summary:
      "Municipal civic service mobile ecosystem deployed for Kathmandu Metropolitan City, serving 100,000+ citizens with digital recommendations and grievance dispatch.",
    lede: "Architected and engineered civic technology mobile applications for Kathmandu Metropolitan City, digitizing municipal recommendations, grievance reporting, and citizen verification workflows.",
    facts: [
      { term: "Platform", description: "Flutter (Android & iOS), Node.js, PostgreSQL" },
      { term: "Scale", description: "100,000+ registered citizens across 32 wards" },
      { term: "Organization", description: "SmartPalika / CellApp, Kathmandu" },
      {
        term: "Key modules",
        description: "eSifaris (digital recommendations), Hello Mayor (grievances), ward services",
      },
      { term: "Deployment", description: "Google Play Store" },
    ],
    demo: "https://play.google.com/store/search?q=kathmandu+metropolitan+city&c=apps&hl=en",
    demoLabel: "View on Google Play",
    cv: [
      "Engineered the official citizen services mobile platform for Kathmandu Metropolitan City, scaling to over 100,000 citizens across 32 municipal wards.",
      "Implemented digital municipal recommendation workflows (eSifaris) and automated grievance routing to local ward officers, reducing turnaround times from days to hours.",
      "Optimized rendering and payload serialization for low-bandwidth cellular networks and varied Android device specifications.",
    ],
    sections: [],
  },
  {
    slug: "nepse-forecasting",
    title: "Forecasting NEPSE prices with LSTMs",
    year: "2023",
    kind: "Machine learning",
    summary:
      "Time-series forecasting on Nepal Stock Exchange equity data, comparing recurrent architectures against naive persistence baselines.",
    lede: "Recurrent sequence modeling using Long Short-Term Memory (LSTM) networks applied to daily closing index data on the Nepal Stock Exchange.",
    facts: [
      { term: "Model", description: "LSTM over windowed price history" },
      { term: "Data", description: "NEPSE daily closing prices" },
      { term: "Evaluated", description: "RMSE against observed trends" },
      { term: "Tools", description: "Python, Keras, Pandas" },
    ],
    repo: "https://github.com/bibekgyawali2/Stock-Market-Prediction-using-LSTM-NEPSE-Dataset",
    sections: [
      {
        heading: "Market Context & Dataset",
        body: [
          "The Nepal Stock Exchange (NEPSE) is an emerging equity market characterized by low liquidity, concentrated sector capitalization, and non-stationary trading volume. Historical daily closing prices and volume metrics were compiled, normalized, and transformed into sliding lookback windows.",
        ],
      },
      {
        heading: "Model Architecture",
        body: [
          "An LSTM recurrent network was implemented in Python using Keras and Pandas. Input features included sequence-windowed closing prices, simple and exponential moving averages, and normalized volatility indicators. The network was trained using Mean Squared Error loss and evaluated across out-of-sample test splits.",
        ],
      },
      {
        heading: "Evaluation & Baseline Analysis",
        body: [
          "While the model achieved a low test Root Mean Squared Error (RMSE) that visually appeared to track market trends, benchmarking against a naive persistence baseline (predicting price(t) = price(t-1)) demonstrated that the LSTM was predominantly learning a one-step delayed identity mapping.",
          "This analysis demonstrated that standard regression metrics on autocorrelated time series can be misleading without strict benchmark comparisons and directional change accuracy metrics.",
        ],
      },
    ],
  },
  {
    slug: "fraud-detection",
    title: "Credit card fraud detection under severe class imbalance",
    year: "2023",
    kind: "Machine learning",
    summary:
      "Classification pipeline on transaction data with <0.2% positive instances, utilizing resampling and threshold optimization.",
    lede: "Binary classification pipeline addressing extreme class imbalance in electronic transaction fraud detection.",
    facts: [
      { term: "Model", description: "Logistic regression baseline" },
      { term: "Problem", description: "Binary classification, positives well under 1%" },
      { term: "Handling", description: "Resampling to correct class balance" },
      { term: "Evaluated", description: "Precision, recall, AUC-ROC" },
    ],
    repo: "https://github.com/bibekgyawali2/Credit-Card-Fraud-Detection-using-Logistic-Regression",
    sections: [
      {
        heading: "Problem Formulation",
        body: [
          "In electronic credit card transaction data, legitimate transactions vastly outnumber fraudulent activity, with positive cases accounting for less than 0.2% of total events. Under this level of class skew, raw classification accuracy is uninformative, as a trivial majority-class classifier achieves >99.8% accuracy while detecting zero fraud.",
        ],
      },
      {
        heading: "Methodology & Resampling",
        body: [
          "A supervised classification pipeline was developed in Python using scikit-learn. Training distributions were adjusted using Synthetic Minority Over-sampling (SMOTE) and targeted undersampling strategies to improve minority class representation without degrading classifier calibration on validation sets.",
        ],
      },
      {
        heading: "Threshold Optimization & Evaluation",
        body: [
          "Models were evaluated using Precision-Recall Area Under the Curve (PR-AUC), F1-score, and cost-matrix analysis. Decision thresholds were tuned explicitly to balance the operational tradeoff between false positive customer verification friction and false negative fraud losses.",
        ],
      },
    ],
  },
];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
