export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  location: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "softseer",
    role: "Application Support Engineer II",
    company: "Softseer Ltd",
    companyUrl: "https://www.softseerltd.ng/",
    period: "Sep 2026 – Present",
    location: "Ikeja, Lagos · On-site",
    bullets: [
      "Assist with API integration tasks and backend implementation activities",
      "Support data annotation and data quality assurance processes",
      "Test applications and report bugs or technical issues",
      "Assist with backend configurations and system setup",
    ],
  },
  {
    id: "sovereign-hr",
    role: "Frontend Engineer",
    company: "Sovereign HR Solutions",
    companyUrl: "https://www.sovereignhrsolutions.com/",
    period: "",
    location: "Remote",
    bullets: [
      "Building the front-end for DYNASTY, an AI-powered multi-tenant HR and Digital Workplace platform, using React, TypeScript, and TanStack (Router/Query)",
      "Collaborating with a Java (Spring Boot) backend team to define API contracts and implement tenant-aware, role-based UI with subscription-driven feature entitlements",
    ],
  },
  {
    id: "delphi-eduhub",
    role: "Backend Developer",
    company: "Delphi EduHub",
    companyUrl: "https://delphieduhub.com/",
    period: "",
    location: "Remote",
    bullets: [
      "Designed a normalized PostgreSQL schema (star/snowflake) for 2,000+ students and instructors",
      "Built RBAC-secured RESTful APIs with NestJS and TypeScript",
      "Containerized the platform with Docker and CI/CD pipelines",
    ],
  },
  {
    id: "accessivo",
    role: "Backend Engineer",
    company: "Accessivo (Techitcheap)",
    companyUrl: "https://accessivo.io/",
    period: "Jul 2025 – Dec 2025",
    location: "Ilorin",
    bullets: [
      "Secured 500+ daily financial transactions with idempotent APIs, atomic SQL Server transactions, and full audit logging",
      "Built Paystack webhook handlers with signature verification and retry logic",
      "Resolved a critical production incident, cutting latency by 35%",
    ],
  },
  {
    id: "archsaint-healthmate",
    role: "Full-Stack Engineer",
    company: "Archsaint Nexus (HealthMate)",
    companyUrl: "https://healthmate.archsaintnexus.com/",
    period: "2026",
    location: "Remote",
    bullets: [
      "Delivered a HIPAA-compliant telemedicine platform for 1,000+ patients with scheduling, pharmacy management, and Daily.co video consultations",
      "Engineered JWT-based RBAC auth restricting patients, doctors, and admins to their permitted resources",
      "Implemented savepoint transactions and deadlock handling",
    ],
  },
  {
    id: "outlier",
    role: "AI Training Engineer (Freelance)",
    company: "Outlier",
    companyUrl: "https://www.outlier.ai/",
    period: "2024",
    location: "Remote",
    bullets: [
      "Evaluated and optimized generative AI models, aligning algorithmic logic with production-grade design principles",
      "Authored reference implementations and test cases to correct flaws in mathematical and algorithmic reasoning",
    ],
  },
];
