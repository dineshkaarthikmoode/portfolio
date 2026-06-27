"use client";

import { motion, Variants } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  outcomes: string[];
  tech: string[];
}

const experiences: Job[] = [
  {
    company: "Prism Distributed Systems",
    role: "Backend Software Engineer",
    period: "Mar 2024 - Present",
    location: "Bengaluru, India (Hybrid)",
    outcomes: [
      "Architected and deployed a multi-tenant microservices payment backend handling 10k+ concurrent transactions, utilizing Java, Spring Boot, and PostgreSQL.",
      "Optimized data querying pipelines by implementing Redis distributed cache cluster with smart cache eviction logic, slashing read latency by 45% (from 180ms to 98ms).",
      "Redesigned the distributed job scheduler using Redis queues and Spring Batch, resulting in a 3x higher throughput and preventing daily background worker race conditions.",
      "Led migrations of legacy relational schemas in MySQL with zero downtime, executing precise database script staging and optimization of database indexes.",
      "Containerized microservices using Docker/AWS ECS and established fully-automated CI/CD pipelines, reducing delivery cycles from days to under 15 minutes."
    ],
    tech: ["Java", "Spring Boot", "MySQL", "Redis", "AWS ECS", "Microservices", "Docker", "REST APIs", "System Design"]
  },
  {
    company: "Apex Tech Labs",
    role: "Associate Backend Developer",
    period: "Sep 2023 - Mar 2024",
    location: "Remote",
    outcomes: [
      "Built real-time system observability pipelines using Spring Boot AOP and logging wrappers, reducing resolution time for production edge cases by 50%.",
      "Refactored relational queries and index configurations, yielding a 35% performance speedup on complex report-generation queries.",
      "Developed high-throughput webhook integrations with third-party billing providers, ensuring failover retry policies and data consistency via transactional outbox patterns.",
      "Coordinated with frontend engineers to design robust REST API contracts, ensuring strict OpenAPI/Swagger specifications and validation mechanisms."
    ],
    tech: ["Java", "Spring Boot", "MySQL", "Hibernate", "REST APIs", "JUnit", "AWS S3", "Git"]
  }
];

export default function Experience() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="experience" className="py-24 md:py-32 bg-[#FAFAF8] border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8"
        >
          {/* Left Column: Section Title (Col span 4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block mb-3">
              Professional Timeline
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-foreground">
              Measurable <br />
              Engineering Impact
            </h2>
            <p className="text-muted text-sm font-sans font-light mt-4 max-w-sm">
              Focusing on building high-availability server logic, reducing performance bottlenecks, and optimizing resource compute footprints.
            </p>
          </div>

          {/* Right Column: Timeline Cards (Col span 8) */}
          <div className="lg:col-span-8 space-y-16 relative before:absolute before:left-0 before:top-4 before:bottom-4 before:w-[1px] before:bg-border-subtle pl-6 md:pl-10">
            {experiences.map((job, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative space-y-6"
              >
                {/* Timeline node dot */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-[11px] h-[11px] rounded-full border-2 border-foreground bg-background" />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-border-subtle pb-4">
                  <div>
                    <h3 className="font-heading text-xl font-normal text-foreground">
                      {job.role}
                    </h3>
                    <p className="font-sans text-sm text-muted font-medium mt-0.5">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end text-xs text-muted font-mono space-y-1">
                    <span className="flex items-center gap-1.5 md:justify-end">
                      <Calendar className="w-3.5 h-3.5" />
                      {job.period}
                    </span>
                    <span className="flex items-center gap-1.5 md:justify-end">
                      <Briefcase className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                  </div>
                </div>

                {/* Outcome list */}
                <ul className="space-y-3.5">
                  {job.outcomes.map((outcome, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3 text-muted text-sm font-sans font-light leading-relaxed">
                      <CheckCircle2 className="w-4.5 h-4.5 text-foreground shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {job.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 bg-card-bg border border-border-subtle text-[10px] uppercase tracking-wider text-muted font-mono rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
