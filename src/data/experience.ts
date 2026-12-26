export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period?: string;
  location: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "sovereign-hr",
    role: "Senior Software Engineer & Solution Architect",
    company: "Sovereign HR Solutions",
    companyUrl: "https://www.sovereignhrsolutions.com/",
    period: "Aug 2026 – Present",
    location: "Remote",
    bullets: [
      "Architected DYNASTY as a Spring Boot modular monolith with clean boundaries, outbox events, PostgreSQL RLS, tenant isolation and audit logging.",
      "Manage Kamatera production infrastructure, Linux configuration, environment secrets and automated test-before-deploy pipelines.",
      "Built AI-powered talent matching with OpenAI, anonymised CV scoring, fallback ranking and PostgreSQL integration tests using Testcontainers.",
      "Implemented ZeptoMail circuit breakers that pause email requests for 2 minutes after repeated HTTP 429 responses, preventing wasted credits and allowing queued login OTP emails to recover.",
    ],
  },
  {
    id: "nigerian-law-publications",
    role: "Full Stack Engineer",
    company: "Nigerian Law Publications Limited",
    location: "Ikeja, Lagos",
    bullets: [
      "Found coupling risks in three services sharing one database and proposed schema-per-service to limit the impact of schema changes.",
      "Traced a live signup failure to a CORS misconfiguration, and mapped the JWT auth chain to find where revoked access could persist.",
      "Flagged an unauthenticated endpoint, a known-CVE dependency and outbox retry gaps before they reached production issues.",
    ],
  },
  {
    id: "softseer",
    role: "Application Support Engineer II",
    company: "Softseer Ltd",
    companyUrl: "https://www.softseerltd.ng/",
    location: "On-site",
    bullets: [
      "Support API integrations, backend configuration, testing and troubleshooting alongside the development team.",
    ],
  },
  {
    id: "accessivo",
    role: "Backend Engineer",
    company: "Accessivo (Techitcheap)",
    companyUrl: "https://accessivo.io/",
    location: "Remote",
    bullets: [
      "Secured 500+ daily transactions in Django REST with idempotent APIs, atomic transactions and audit logging, with zero data corruption.",
      "Built Paystack webhooks with signature checks and retries, and cut latency 35% during a production incident.",
    ],
  },
  {
    id: "delphi-eduhub",
    role: "Backend Developer",
    company: "Delphi EduHub",
    companyUrl: "https://delphieduhub.com/",
    period: "2025",
    location: "Remote",
    bullets: [
      "Designed the PostgreSQL schema and RBAC NestJS APIs for 2,000+ users, containerised with Docker and CI/CD.",
    ],
  },
];
