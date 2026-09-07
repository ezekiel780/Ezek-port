export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  projectUrl: string;
  linkText: string;
}

export const projects: Project[] = [
  {
    id: "fraud-detection",
    title: "Real-Time Fraud Detection System",
    description:
      "Processed 1,000+ transactions/sec at sub-150ms using three concurrent fraud rules — Redis velocity, spend limits, and geo-velocity checks. Secured with idempotent checks, HMAC webhook verification, JWT + RBAC, refresh token rotation, and OTP verification.",
    imageUrl:
      "https://res.cloudinary.com/iservecloud/image/upload/v1622574264/index_liinkh.jpg",
    imageAlt: "Real-Time Fraud Detection System",
    projectUrl: "https://frauguard-frontend-opal.vercel.app",
    linkText: "View Project",
  },
  {
    id: "novu",
    title: "Novu — Real-Time Messaging Platform",
    description:
      "Enabled real-time communication for 5,000+ concurrent users at sub-120ms via WebSockets and an event-driven NestJS backend. Handled 100,000+ daily messages with Redis/BullMQ; added WebRTC calling, presence tracking, and JWT auth.",
    imageUrl:
      "https://res.cloudinary.com/iservecloud/image/upload/v1657739073/thepeer_jb1i4j.png",
    imageAlt: "Novu Real-Time Messaging Platform",
    projectUrl: "",
    linkText: "View Project",
  },
];
