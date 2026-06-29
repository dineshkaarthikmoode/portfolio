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
    items: ["Java", "SQL", "Python", "JavaScript"]
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Java Servlets", "REST APIs", "JDBC"]
  },
  {
    category: "Databases & AWS",
    items: ["MySQL", "DynamoDB", "Elasticsearch", "S3", "SQS", "Lambda"]
  },
  {
    category: "Systems Core",
    items: ["OOP", "Data Structures", "Multithreading", "Distributed Systems", "Performance Optimization", "Authentication & Authorization", "Background Jobs"]
  },
  {
    category: "Scale & Reliability",
    items: ["Rate Limiting", "Load Balancing", "Horizontal & Vertical Scaling"]
  },
  {
    category: "Developer Tools",
    items: ["Git", "Maven", "Linux", "Postman"]
  }
];

// Experience and Project Mapping Database for Skills
const skillUsageMap: Record<string, { roles: string[]; projects: string[] }> = {
  "Java": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "SQL": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Python": {
    roles: ["Systems Developer"],
    projects: ["Distributed URL Shortener"]
  },
  "JavaScript": {
    roles: ["Systems Developer"],
    projects: ["Media Intelligence Platform", "Dinesh Kaarthik Portfolio"]
  },
  "Spring Boot": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Java Servlets": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform"]
  },
  "REST APIs": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "JDBC": {
    roles: ["Software Engineer – Backend"],
    projects: ["Media Intelligence Platform"]
  },
  "MySQL": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "DynamoDB": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform"]
  },
  "Elasticsearch": {
    roles: ["Software Engineer – Backend"],
    projects: ["Media Intelligence Platform"]
  },
  "S3": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform"]
  },
  "SQS": {
    roles: ["Software Engineer – Backend"],
    projects: ["Media Intelligence Platform"]
  },
  "Lambda": {
    roles: ["Software Engineer – Backend"],
    projects: ["Media Intelligence Platform"]
  },
  "OOP": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Data Structures": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Multithreading": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Distributed URL Shortener"]
  },
  "Distributed Systems": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Performance Optimization": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Authentication & Authorization": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Background Jobs": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform"]
  },
  "Rate Limiting": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Load Balancing": {
    roles: ["Software Engineer – Backend"],
    projects: ["Media Intelligence Platform"]
  },
  "Horizontal & Vertical Scaling": {
    roles: ["Software Engineer – Backend"],
    projects: ["Media Intelligence Platform"]
  },
  "Git": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Maven": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Linux": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
  },
  "Postman": {
    roles: ["Software Engineer – Backend", "Systems Developer"],
    projects: ["Server Usage Analytics", "Media Intelligence Platform", "Distributed URL Shortener"]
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
    <section id="skills" className="py-12 md:py-16 bg-[#F3F3F0] border-t border-border-subtle flex-grow">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-between h-full min-h-[480px]">
        
        <div>
          {/* Section Header */}
          <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block">
                Capabilities
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-light tracking-tight text-foreground">
                Technical Stack
              </h2>
            </div>
            <p className="text-muted text-xs max-w-sm font-sans font-light leading-relaxed">
              Hover over any capability to trace where it was deployed in my professional work history and software case studies.
            </p>
          </div>

          {/* Skills List Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            className="space-y-4"
          >
            {skillSets.map((set, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 pb-3 border-b border-border-subtle last:border-b-0"
              >
                {/* Category label */}
                <div className="lg:col-span-3">
                  <h3 className="font-heading text-[10px] font-semibold tracking-wider uppercase text-foreground/80 mt-1">
                    {set.category}
                  </h3>
                </div>

                {/* Items List */}
                <div className="lg:col-span-9 flex flex-wrap gap-x-5 gap-y-2.5">
                  {set.items.map((skill, sIdx) => {
                    const isHovered = hoveredSkill === skill;
                    const isAnyHovered = hoveredSkill !== null;
                    
                    return (
                      <span
                        key={sIdx}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className="font-heading text-sm sm:text-base font-light cursor-default transition-all duration-300 relative inline-flex items-center"
                        style={{
                          color: isHovered 
                            ? "var(--foreground)" 
                            : isAnyHovered 
                              ? "rgba(112, 112, 112, 0.25)" 
                              : "var(--muted)",
                          transform: isHovered ? "scale(1.03)" : "scale(1)",
                        }}
                      >
                        {skill}
                        {sIdx < set.items.length - 1 && (
                          <span 
                            className="ml-5 text-border-subtle text-[10px] select-none pointer-events-none"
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
        <div className="min-h-[72px] mt-8 pt-4 border-t border-border-subtle">
          <AnimatePresence mode="wait">
            {activeUsage ? (
              <motion.div
                key={hoveredSkill}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {/* Roles deployment */}
                {activeUsage.roles.length > 0 && (
                  <div className="flex gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-foreground shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[8px] uppercase tracking-widest font-bold text-muted mb-0.5">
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
                  <div className="flex gap-2">
                    <FolderGit2 className="w-3.5 h-3.5 text-foreground shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[8px] uppercase tracking-widest font-bold text-muted mb-0.5">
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
                className="text-[11px] font-sans font-light text-muted italic"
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
