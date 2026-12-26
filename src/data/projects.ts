export interface Project {
  id: string;
  title: string;
  description: string;
  projectUrl?: string;
  linkText?: string;
}

export const projects: Project[] = [
  {
    id: "fraud-detection",
    title: "Real-Time Fraud Detection",
    description:
      "1,000+ transactions/sec at sub-150ms with Redis velocity, spend-limit and geo-velocity rules, HMAC webhooks and JWT.",
  },
  {
    id: "novu",
    title: "Novu — Real-Time Messaging",
    description:
      "5,000+ concurrent users at sub-120ms over WebSockets, with 100,000+ daily messages on Redis/BullMQ.",
  },
];
