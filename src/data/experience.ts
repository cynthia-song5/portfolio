export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  note?: string; // e.g. "incoming"
  current?: boolean; // shows a small star beside the role
  bullets: string[];
}

// Newest first.
export const experience: Experience[] = [
  {
    id: "coderabbit",
    current: true,
    role: "software engineer intern",
    company: "CodeRabbit",
    period: "jan – may 2027",
    bullets: [],
  },
  {
    id: "clay",
    current: true,
    role: "campus ambassador",
    company: "Clay",
    period: "jan 2027 – now",
    bullets: [],
  },
  {
    id: "aws",
    role: "software engineer intern",
    company: "Amazon Web Services",
    period: "aug – dec 2026",
    bullets: [
      "Engineered natural-language-to-procedure generation for data centers using AWS Bedrock, MCP tools, and LLM grounding",
      "Raised publish pass rate from 0% to 99% with iterative CFL repair, multi-turn state, and human-in-the-loop review",
      "Built an end-to-end self-correcting AI agent with a React/TypeScript UI, CDK pipelines, and CloudWatch monitoring/metrics",
    ],
  },
  {
    id: "klaviyo",
    role: "software engineer intern",
    company: "Klaviyo",
    period: "jun – aug 2026",
    bullets: [
      "Architected and shipped Compliance Hub end-to-end: 6 customer-facing SMS analytics and 5 TCPA KPIs",
      "Engineered a real-time, zero-backfill analytics pipeline with deduplicated, feature-gated event ingestion across Statsig, Kafka, and React Query for accounts managing 100K+ SMS subscribers",
      "Built 2 event-driven compliance pipelines on SQS/Kafka and DynamoDB that automatically surface non-compliant SMS configurations",
    ],
  },
  {
    id: "pathotrace",
    current: true,
    role: "founding engineer",
    company: "PathoTrace",
    period: "oct 2025 – now",
    bullets: [
      "Built a React Native + FastAPI mobile app that delivers real-time pathogen risk scores with <2s latency",
      "Wrote a Python/OpenCV computer vision pipeline that quantifies contamination using adaptive white balance and CLAHE",
      "Helped secure $80K in accelerator funding and 1st place out of 100+ teams at Best of Student Startups and the President's Buckeye Accelerator by turning 200+ user interviews into product and system design decisions",
    ],
  },
  {
    id: "onramp",
    role: "innovation analyst",
    company: "OnRamp",
    period: "aug – nov 2025",
    bullets: [
      "Applied lean startup and design thinking to validate the market for a confidential AI innovation, defining customer segments and recommending a go-to-market strategy across multiple use cases",
    ],
  },
  {
    id: "awareability",
    role: "software development intern",
    company: "AwareAbility Technologies",
    period: "may – aug 2025",
    bullets: [
      "Converted simulation workflows to Python and automated analysis, cutting processing time from 20+ minutes to under 5 seconds",
      "Developed interactive C++ visualizations of X-ray production efficiency across 30+ simulation parameters for technical and non-technical stakeholders",
    ],
  },
  {
    id: "wexner",
    role: "ai/ml research intern",
    company: "Wexner Medical Center",
    period: "may – aug 2025",
    bullets: [
      "Placed 18th globally in the PhysioNet Challenge 2025 (200+ teams) with open-source ML for Chagas disease detection from 100k+ 12-lead ECGs",
      "Designed a modular feature extraction system with PCA-based dimensionality reduction",
      "Implemented a scalable XGBoost pipeline with hybrid feature selection, driving a 9.75× improvement in AUPRC",
    ],
  },
  {
    id: "klossy",
    role: "instructor assistant",
    company: "Kode With Klossy",
    period: "mar – aug 2025",
    bullets: [
      "Taught web development (HTML, CSS, JS) and mentored 60+ students of varying skill levels",
      "Facilitated Culture of Tech discussions on accessibility and inclusion with industry partners including Apple and Disney",
    ],
  },
  {
    id: "osu-ta",
    role: "dsa teaching assistant",
    company: "Ohio State",
    period: "jan 2025 – may 2026",
    bullets: [
      "Supported 140+ students through office hours, personalized feedback, and grading",
    ],
  },
  {
    id: "dlg",
    role: "research intern",
    company: "Discovery Lab Global",
    period: "may – aug 2024",
    bullets: [
      "Led a team of 5, defining scope, milestones, and deliverables for a technical paper on GPT's role in decision-making",
      "Designed an AI Fundamentals course for non-technical learners with a hands-on SmartPong project",
    ],
  },
];
