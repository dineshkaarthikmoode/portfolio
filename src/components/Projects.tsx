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
    id: "hydra-db",
    num: "01",
    title: "Hydra-DB",
    subtitle: "High-Throughput Distributed Cache Cluster",
    icon: <Server className="w-5 h-5" />,
    problem: "Heavy relational database read-amplification caused server lockups and API timeouts during high-traffic request spikes.",
    architecture: "A two-tier cache architecture. L1 cache resides in JVM local memory (guaranteed sub-millisecond lookups) synchronized via Reactive Netty pub/sub. L2 cache leverages a clustered Redis fallback.",
    challenges: "Handling cache stampede (thundering herd) and maintaining strict cache consistency across multiple running microservice instances during hot-key updates.",
    solution: "Designed a lock-free distributed mutex utilizing Redis scripting (Lua) to ensure only one worker refreshes the cache, and implemented a cache-aside synchronization engine.",
    results: "Reduced database load by 68%, reduced L1 cache retrieval time to <1ms, and increased overall read throughput from 4,000 to 22,000 requests per second.",
    tech: ["Java", "Spring Boot", "Redis Cluster", "Netty", "Lua Scripting", "MySQL", "AWS S3"],
    github: "https://github.com",
    casestudy: "#"
  },
  {
    id: "sentinel-auth",
    num: "02",
    title: "Sentinel-Auth",
    subtitle: "Distributed JWT & Edge Security Gatekeeper",
    icon: <ShieldCheck className="w-5 h-5" />,
    problem: "High latency in gateway security verifications because of synchronous database lookups for session validation and blocklist checks.",
    architecture: "Edge token validation service using asymmetric RSA key rotation, integrated directly at the API Gateway level with global caching rules.",
    challenges: "Enforcing near-instant session revocation (blocklisting) across globally distributed nodes without reintroducing database roundtrip latencies.",
    solution: "Built a space-efficient Distributed Bloom Filter replication engine. Revoked sessions are broadcasted via Redis Pub/Sub, updating in-memory filters at edge instances within milliseconds.",
    results: "Slashed authentication overhead latency from 85ms to 3.8ms per request, while enabling high-concurrency session revocation checks with minimal memory footprint.",
    tech: ["Java", "Spring Cloud Gateway", "Redis Pub/Sub", "JWT / Cryptography", "Docker", "Prometheus"],
    github: "https://github.com",
    casestudy: "#"
  },
  {
    id: "cronflow",
    num: "03",
    title: "CronFlow",
    subtitle: "Real-Time Event-Driven Scheduler Engine",
    icon: <Clock className="w-5 h-5" />,
    problem: "Duplicate task executions and missed job runs due to split-brain errors in a single-instance node cron framework.",
    architecture: "A distributed job scheduler engine utilizing leader-election consensus and work partitioning among active worker instances.",
    challenges: "Ensuring 'exactly-once' execution semantics under high network latency and handling worker nodes crashing mid-task execution.",
    solution: "Implemented a distributed locking protocol using Redlock (Redis) combined with a database transactional outbox pattern to track worker heartbeats and auto-reassign failed tasks.",
    results: "Processed 10M+ daily events with an execution guarantee of 99.999% and zero duplicate runs since deployment.",
    tech: ["Java", "Spring Batch", "Redis (Redlock)", "PostgreSQL", "Kafka", "AWS CloudWatch"],
    github: "https://github.com",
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
