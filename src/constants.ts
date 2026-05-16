import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalDetails: {
    fullName: "ALEXANDER CHEN",
    email: "alex.chen@example.com",
    phone: "+1 (555) 123-4567",
    linkedin: "linkedin.com/in/alexc",
    github: "github.com/alexc-dev",
  },
  experience: [
    {
      id: "1",
      role: "Senior Backend Engineer",
      company: "Stripe",
      startDate: "Aug 2021",
      endDate: "Present",
      isAtoOptimized: true,
      bullets: [
        "Architected and scaled a distributed ledger system handling 5M+ daily transactions using Go and Apache Kafka.",
        "Reduced API latency by 40% through aggressive query optimization and Redis caching strategies.",
        "Led a squad of 4 engineers to migrate monolith payment processing to granular gRPC microservices."
      ]
    },
    {
      id: "2",
      role: "Software Engineer II",
      company: "Twilio",
      startDate: "Jun 2018",
      endDate: "Jul 2021",
      isAtoOptimized: true,
      bullets: [
        "Developed core routing logic for SMS delivery APIs in Python, maintaining 99.99% uptime.",
        "Implemented automated CI/CD pipelines using Jenkins and Docker, cutting deployment times in half."
      ]
    }
  ],
  education: [
    {
      id: "e1",
      school: "University of California, Berkeley",
      degree: "B.S. in Computer Science",
      date: "May 2018",
      gpa: "3.8/4.0"
    }
  ],
  skills: {
    languages: ["Go", "Python", "Rust", "Java", "SQL", "TypeScript"],
    frameworks: ["Kafka", "Kubernetes", "Docker", "PostgreSQL", "Redis", "AWS", "gRPC"]
  }
};
