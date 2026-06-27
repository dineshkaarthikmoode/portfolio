"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Briefcase, FolderGit2 } from "lucide-react";

interface SkillCategory {
  category: string;
  items: string[];
}

const skillSets: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java (JDK 8/17/21)", "SQL", "Go", "TypeScript", "JavaScript", "HTML/CSS", "Bash"]
  },
  {
    category: "Frameworks",
    items: ["Spring Boot", "Spring Cloud", "Spring Security", "Hibernate ORM", "Spring Batch", "JUnit 5", "Express.js"]
  },
  {
    category: "Databases & Caches",
    items: ["MySQL", "PostgreSQL", "Redis Cluster", "Redis Pub/Sub", "MongoDB", "Elasticsearch"]
  },
  {
    category: "Architecture & Design",
    items: ["Microservices", "Distributed Systems", "Event-Driven Architecture", "RESTful APIs", "System Design", "Concurrency & Threading", "Message Queuing (Kafka)"]
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS (ECS, EC2, RDS, S3)", "Docker", "Kubernetes", "Linux Shell / Bash CLI", "CI/CD (GitHub Actions)", "Git Version Control"]
  },
  {
    category: "Tools & Observability",
    items: ["Prometheus", "Grafana", "Maven", "Gradle", "IntelliJ IDEA", "Postman", "Docker Compose"]
  }
];

// Experience and Project Mapping Database for Skills
const skillUsageMap: Record<string, { roles: string[]; projects: string[] }> = {
  "Java (JDK 8/17/21)": {
    roles: ["Backend Software Engineer at Prism Distributed Systems", "Associate Backend Developer at Apex Tech Labs"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "SQL": {
    roles: ["Backend Software Engineer at Prism Distributed Systems", "Associate Backend Developer at Apex Tech Labs"],
    projects: ["Hydra-DB", "CronFlow"]
  },
  "Go": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Sentinel-Auth"]
  },
  "TypeScript": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Sentinel-Auth", "Dinesh Kaarthik Portfolio"]
  },
  "Spring Boot": {
    roles: ["Backend Software Engineer at Prism Distributed Systems", "Associate Backend Developer at Apex Tech Labs"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "Spring Cloud": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Sentinel-Auth"]
  },
  "Spring Security": {
    roles: ["Backend Software Engineer at Prism Distributed Systems", "Associate Backend Developer at Apex Tech Labs"],
    projects: ["Sentinel-Auth"]
  },
  "Hibernate ORM": {
    roles: ["Associate Backend Developer at Apex Tech Labs"],
    projects: ["Hydra-DB"]
  },
  "Spring Batch": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["CronFlow"]
  },
  "MySQL": {
    roles: ["Backend Software Engineer at Prism Distributed Systems", "Associate Backend Developer at Apex Tech Labs"],
    projects: ["Hydra-DB"]
  },
  "PostgreSQL": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["CronFlow"]
  },
  "Redis Cluster": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "Redis Pub/Sub": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Hydra-DB", "Sentinel-Auth"]
  },
  "Microservices": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "Distributed Systems": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "Event-Driven Architecture": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["CronFlow"]
  },
  "RESTful APIs": {
    roles: ["Backend Software Engineer at Prism Distributed Systems", "Associate Backend Developer at Apex Tech Labs"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "Message Queuing (Kafka)": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["CronFlow"]
  },
  "AWS (ECS, EC2, RDS, S3)": {
    roles: ["Backend Software Engineer at Prism Distributed Systems", "Associate Backend Developer at Apex Tech Labs"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "Docker": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Hydra-DB", "Sentinel-Auth", "CronFlow"]
  },
  "Kubernetes": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Sentinel-Auth"]
  },
  "Prometheus": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Sentinel-Auth"]
  },
  "Grafana": {
    roles: ["Backend Software Engineer at Prism Distributed Systems"],
    projects: ["Sentinel-Auth"]
  }
};

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const activeUsage = hoveredSkill ? skillUsageMap[hoveredSkill] : null;

  return (
    <section id="skills" className="py-24 md:py-32 bg-[#F3F3F0] border-t border-border-subtle flex-grow">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-between h-full min-h-[600px]">
        
        <div>
          {/* Section Header */}
          <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block">
                Capabilities
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight text-foreground">
                Technical Stack
              </h2>
            </div>
            <p className="text-muted text-sm max-w-sm font-sans font-light leading-relaxed">
              Hover over any capability to trace where it was deployed in my professional work history and software case studies.
            </p>
          </div>

          {/* Skills List Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            className="space-y-10"
          >
            {skillSets.map((set, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 pb-6 border-b border-border-subtle last:border-b-0"
              >
                {/* Category label */}
                <div className="lg:col-span-3">
                  <h3 className="font-heading text-xs font-semibold tracking-wider uppercase text-foreground">
                    {set.category}
                  </h3>
                </div>

                {/* Items List */}
                <div className="lg:col-span-9 flex flex-wrap gap-x-6 gap-y-4">
                  {set.items.map((skill, sIdx) => {
                    const isHovered = hoveredSkill === skill;
                    const isAnyHovered = hoveredSkill !== null;
                    
                    return (
                      <span
                        key={sIdx}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className="font-heading text-lg sm:text-xl font-light cursor-default transition-all duration-300 relative inline-flex items-center"
                        style={{
                          color: isHovered 
                            ? "var(--foreground)" 
                            : isAnyHovered 
                              ? "rgba(112, 112, 112, 0.25)" 
                              : "var(--muted)",
                          transform: isHovered ? "scale(1.05)" : "scale(1)",
                        }}
                      >
                        {skill}
                        {sIdx < set.items.length - 1 && (
                          <span 
                            className="ml-6 text-border-subtle text-xs select-none pointer-events-none"
                            style={{
                              color: isAnyHovered ? "rgba(232, 232, 232, 0.15)" : "var(--border-subtle)"
                            }}
                          >
                            •
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dynamic Mapping Verification Drawer */}
        <div className="min-h-[96px] mt-16 pt-6 border-t border-border-subtle">
          <AnimatePresence mode="wait">
            {activeUsage ? (
              <motion.div
                key={hoveredSkill}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {/* Roles deployment */}
                {activeUsage.roles.length > 0 && (
                  <div className="flex gap-3">
                    <Briefcase className="w-4 h-4 text-foreground shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[9px] uppercase tracking-widest font-bold text-muted mb-1">
                        Deployed In Professional Role
                      </h4>
                      <p className="text-xs font-sans font-light text-foreground leading-relaxed">
                        {activeUsage.roles.join(" • ")}
                      </p>
                    </div>
                  </div>
                )}

                {/* Projects deployment */}
                {activeUsage.projects.length > 0 && (
                  <div className="flex gap-3">
                    <FolderGit2 className="w-4 h-4 text-foreground shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[9px] uppercase tracking-widest font-bold text-muted mb-1">
                        Utilized in Case Studies
                      </h4>
                      <p className="text-xs font-sans font-light text-foreground leading-relaxed">
                        {activeUsage.projects.join(" • ")}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-sans font-light text-muted italic"
              >
                Hover over a highlighted capability to review system validation...
              </motion.p>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
