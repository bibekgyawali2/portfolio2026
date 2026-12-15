/**
 * Project pages. Every claim here must be checkable against the CV
 * (../CV/Bibek_Gyawali_CV.tex), a public repo, a live site, or a store listing.
 * See CLAUDE.md, "Content rules".
 */
export type Project = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  /** One or two sentences, used in lists. */
  summary: string;
  /** Opening line on the project's own page. */
  lede: string;
  facts: { term: string; description: string }[];
  /** Shown on the homepage and project index, e.g. "September 2026 – Present". */
  period?: string;
  repo?: string;
  /** Optional link to a running deployment or app store. */
  demo?: string;
  demoLabel?: string;
  sections: { heading: string; body: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "noveltyaxis",
    title: "NoveltyAxis",
    year: "2026",
    period: "September 2026 – Present",
    kind: "Research tool",
    demo: "https://noveltyaxis.com/",
    demoLabel: "noveltyaxis.com",
    summary:
      "Built an AI agent that tests whether a research idea is new, weighing each step’s gain and cost.",
    lede: "A web service that checks whether a research idea has already been published, reviews draft papers, and checks reference lists.",
    facts: [
      { term: "Stack", description: "Rust, Axum, Python, TypeScript, Next.js, PostgreSQL, Docker, AWS" },
      { term: "Paper sources", description: "arXiv, OpenAlex, Semantic Scholar, Crossref" },
      { term: "Tools", description: "Idea check, paper review, reference checker" },
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "*Idea check.* Given a research idea, an agent searches the literature for the closest published work and reports what it found. Before each step, it weighs the step’s expected gain against its cost.",
          "*Paper review.* Gives reviewer-style feedback on a draft paper or thesis chapter, and suggests venues grouped by SCImago quartile.",
          "*Reference checker.* Checks each reference against Crossref, OpenAlex, and arXiv, and flags references that cannot be found or that have been retracted.",
        ],
      },
      {
        heading: "How it is built",
        body: [
          "Every quote the agent uses as evidence is checked word for word against the stored abstract or full text of the paper before the claim is accepted.",
          "One Rust program runs the agent, the paper searches, and the web service, deployed on AWS. The backend was first written in Python and later rewritten in Rust.",
        ],
      },
    ],
  },
  {
    slug: "ventilator",
    title: "Low-cost automated ventilator",
    year: "2021",
    kind: "BE final-year project",
    summary:
      "A ventilator prototype with a closed-loop PID controller in embedded C that regulates airway pressure, with sensors for SpO₂, heart rate, and body temperature.",
    lede: "Final-year project: a low-cost automated ventilator with real-time patient monitoring.",
    facts: [
      { term: "Control", description: "Closed-loop PID controller in embedded C on Arduino" },
      { term: "Sensors", description: "MAX30100 (SpO₂, heart rate), MPX5010 (pressure), LM35 (temperature)" },
      { term: "Interfaces", description: "I²C and analogue" },
    ],
    sections: [
      {
        heading: "What I built",
        body: [
          "A motor-driven actuator compresses a bag-valve mask. A PID controller in embedded C on an Arduino regulates airway pressure, using readings from an MPX5010 pressure sensor.",
          "A MAX30100 sensor measures SpO₂ and heart rate over I²C, and an LM35 sensor measures body temperature, so the patient can be monitored in real time.",
        ],
      },
    ],
  },
  {
    slug: "kathmandu-metropolitan-app",
    title: "Kathmandu Metropolitan City app",
    year: "2023",
    kind: "Mobile app",
    summary:
      "The official Kathmandu Metropolitan City app for municipal services, which I co-developed at CellApp.",
    lede: "The official Kathmandu Metropolitan City app, built in Flutter at CellApp, where I worked on registration, payments, complaints, and recommendation letters.",
    facts: [
      { term: "Platform", description: "Flutter, Dart, REST APIs" },
      { term: "Organization", description: "CellApp, Kathmandu" },
      { term: "Available on", description: "Google Play" },
    ],
    demo: "https://play.google.com/store/apps/details?id=co.cellapp.smartpalika.kathmandumetropolitancity",
    demoLabel: "View on Google Play",
    sections: [
      {
        heading: "What I worked on",
        body: [
          "*Registration.* Residents register by household number, which links their account to the city’s household records.",
          "*Payments.* Payment gateways and the city’s tax-payment service, so residents can pay municipal taxes and fees in the app.",
          "*Hello Mayor, Jana Gunaso.* A channel for residents to file complaints with the city and track them.",
          "*eSifaris.* Digitally signed recommendation letters, so residents do not have to visit the ward office.",
        ],
      },
    ],
  },
  {
    slug: "nepse-forecasting",
    title: "Forecasting NEPSE stock prices with an LSTM",
    year: "2023",
    kind: "Machine learning",
    summary:
      "A two-layer LSTM in Keras that predicts the next day’s closing price of NABIL Bank shares from the previous 60 days.",
    lede: "A Keras LSTM that predicts daily closing prices for one stock on the Nepal Stock Exchange.",
    facts: [
      { term: "Data", description: "NABIL Bank daily closing prices from a Kaggle NEPSE dataset" },
      { term: "Model", description: "Two LSTM layers (50 units, dropout 0.2), 60-day input window" },
      { term: "Tools", description: "Python, TensorFlow/Keras, pandas, scikit-learn" },
    ],
    repo: "https://github.com/bibekgyawali2/Stock-Market-Prediction-using-LSTM-NEPSE-Dataset",
    sections: [
      {
        heading: "What I did",
        body: [
          "Scaled closing prices to [0, 1] and cut them into 60-day windows, giving 1,790 training and 448 test sequences.",
          "Trained a two-layer LSTM with mean squared error loss for 20 epochs, then plotted predicted against actual prices on the test set.",
        ],
      },
    ],
  },
  {
    slug: "fraud-detection",
    title: "Credit card fraud detection with imbalanced data",
    year: "2023",
    kind: "Machine learning",
    summary:
      "Logistic regression on the Kaggle credit card fraud dataset, where 0.17% of transactions are fraud, comparing class weights, undersampling, and SMOTE.",
    lede: "Logistic regression for credit card fraud, comparing three ways to handle a dataset in which 0.17% of transactions are fraud.",
    facts: [
      { term: "Data", description: "Kaggle credit card fraud dataset (0.17% fraud)" },
      { term: "Model", description: "Logistic regression" },
      { term: "Evaluated by", description: "Precision, recall, area under the precision–recall curve" },
      { term: "Serving", description: "Streamlit app and FastAPI endpoint" },
    ],
    repo: "https://github.com/bibekgyawali2/Credit-Card-Fraud-Detection-using-Logistic-Regression",
    sections: [
      {
        heading: "What I did",
        body: [
          "Split the data 80/20 with stratification, then scaled the amount and time features with a robust scaler fitted on the training set only.",
          "Compared three ways to handle the imbalance: class weights, random undersampling, and SMOTE. All three caught 92% of fraud cases in the test set, but at low precision (4–6%). Area under the precision–recall curve was 0.76 with class weights, 0.73 with undersampling, and 0.77 with SMOTE.",
          "Saved the class-weighted model and served it through a Streamlit app and a FastAPI endpoint.",
        ],
      },
    ],
  },
];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
