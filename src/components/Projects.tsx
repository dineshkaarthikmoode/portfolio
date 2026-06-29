"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ArrowRight, Server, ShieldCheck, Clock } from "lucide-react";

interface Project {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  problem: string;
  architecture: string;
  challenges: string;
  solution: string;
  results: string;
  tech: string[];
  github: string;
  casestudy: string;
}

const projects: Project[] = [
  {
    id: "activity-analytics",
    num: "01",
    title: "Server Usage Analytics",
    subtitle: "User Activity & API Tracking Engine",
    icon: <Server className="w-5 h-5" />,
    problem: "Lack of visibility into API consumption rates, user behavioral tracking, and AI token overheads, leading to unpredictable cloud compute costs.",
    architecture: "Built using Java and Java Servlets to intercept and process all incoming request payloads asynchronously. Metadata (timestamps, endpoints, user IDs) is stored in AWS DynamoDB, with high-volume raw usage logs archived in AWS S3.",
    challenges: "Maintaining low processing overhead and avoiding API response latency during concurrent write requests to DynamoDB.",
    solution: "Implemented a memory-efficient telemetry buffering queue that batch-writes logs asynchronously, ensuring zero impact on critical API performance.",
    results: "Successfully logged daily transactions, providing visibility into feature engagement, calculating user session duration, and tracking AI model costs to optimize compute expenses.",
    tech: ["Java", "Servlets", "AWS DynamoDB", "AWS S3", "MySQL", "REST APIs", "Multi-Threading"],
    github: "https://github.com/dineshkaarthikmoode",
    casestudy: "#"
  },
  {
    id: "media-intelligence",
    num: "02",
    title: "Media Intelligence Platform",
    subtitle: "Virality Detection & Real-Time Alerting System",
    icon: <ShieldCheck className="w-5 h-5" />,
    problem: "Tracking real-time social spikes, post virality, and keyword trend velocities across millions of news and social platform records was slow and resource-heavy.",
    architecture: "Real-time ingestion pipeline written in Spring Boot and Java Servlets, indexing and queries powered by Elasticsearch clusters. Ingests and processes content from X, YouTube, TikTok, Reddit, Instagram, and news feeds.",
    challenges: "Dynamically calculating growth velocity metrics for millions of active topics and hashtags while dispatching automated notifications under high transaction rates.",
    solution: "Devised a sliding-window analytics index in Elasticsearch combined with AWS SQS and Lambda worker functions to compute post growth rates and trigger scheduled thresholds.",
    results: "Analyzes and indexes millions of global publications and posts daily, with viral spike alerts computed and dispatched in under 5 seconds.",
    tech: ["Java", "Spring Boot", "Elasticsearch", "AWS SQS", "AWS Lambda", "AWS DynamoDB", "MySQL", "AWS S3"],
    github: "https://github.com/dineshkaarthikmoode",
    casestudy: "#"
  },
  {
    id: "url-shortener",
    num: "03",
    title: "Distributed URL Shortener",
    subtitle: "High-Performance Redirect & Analytics Engine",
    icon: <Clock className="w-5 h-5" />,
    problem: "Handling massive redirect traffic spikes without hitting backend database constraints, and collecting detailed redirection analytics in real time.",
    architecture: "Built using Spring Boot for core routing, utilizing Redis for low-latency L1 URL mapping lookups and PostgreSQL for persistent L2 storage.",
    challenges: "Mitigating database read latency and implementing high-throughput, secure session authentication and rate-limiting gates.",
    solution: "Utilized JWT security authentication combined with Redis-based Token Bucket rate limiting, and dockerized the microservice for scalable deployment.",
    results: "Handled concurrent redirection requests with sub-10ms latency overhead, securing endpoints and gathering analytics seamlessly.",
    tech: ["Spring Boot", "Redis", "PostgreSQL", "Docker", "JWT", "REST APIs", "Rate Limiting"],
    github: "https://github.com/dineshkaarthikmoode",
    casestudy: "#"
  }
];

export default function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedProject(expandedProject === id ? null : id);
  };

  return (
    <section id="projects" className="py-24 md:py-32 bg-[#F3F3F0] border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block">
              Case Studies
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight text-foreground">
              Core Backend Projects
            </h2>
          </div>
          <p className="text-muted text-sm max-w-sm font-sans font-light">
            An in-depth look at architectural designs, scaling bottlenecks, and structural challenges solved in production.
          </p>
        </div>

        {/* Projects Column Stack */}
        <div className="space-y-8">
          {projects.map((project, idx) => {
            const isExpanded = expandedProject === project.id;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                whileHover={{ scale: 0.995 }}
                className="bg-background rounded-2xl border border-border-subtle p-6 md:p-10 transition-shadow duration-300 hover:shadow-lg group"
              >
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-muted font-bold tracking-widest">
                      {project.num}
                    </span>
                    <div className="p-2 bg-card-bg rounded-lg border border-border-subtle text-foreground">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="font-heading text-xl md:text-2xl font-normal text-foreground group-hover:opacity-80 transition-opacity">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted uppercase tracking-wider mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors py-1"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    <button
                      suppressHydrationWarning
                      onClick={() => toggleExpand(project.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-foreground text-background rounded-lg hover:opacity-85 transition-opacity cursor-pointer font-sans text-xs uppercase tracking-wider font-semibold"
                    >
                      {isExpanded ? "Collapse" : "System Details"}
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-90" : ""}`} />
                    </button>
                  </div>
                </div>

                {/* Core Metrics Quick View */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-border-subtle">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2">The Challenge</h4>
                    <p className="text-sm font-sans font-light text-foreground leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2">Outcome & Speedup</h4>
                    <p className="text-sm font-sans font-light text-foreground leading-relaxed font-medium">
                      {project.results}
                    </p>
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 mt-6 border-t border-border-subtle grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Column 1: Architecture */}
                        <div>
                          <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2">System Architecture</h4>
                          <p className="text-xs font-sans font-light text-muted leading-relaxed">
                            {project.architecture}
                          </p>
                        </div>
                        {/* Column 2: Specific Bottleneck */}
                        <div>
                          <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2">Edge-Case Challenge</h4>
                          <p className="text-xs font-sans font-light text-muted leading-relaxed">
                            {project.challenges}
                          </p>
                        </div>
                        {/* Column 3: The Workaround */}
                        <div>
                          <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2">Engineering Solution</h4>
                          <p className="text-xs font-sans font-light text-muted leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {/* Tech Used Tag-Stack */}
                      <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-border-subtle">
                        {project.tech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 bg-card-bg border border-border-subtle text-[10px] uppercase tracking-wider text-muted font-mono rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
