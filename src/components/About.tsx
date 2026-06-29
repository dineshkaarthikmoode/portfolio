"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, useScroll, Variants } from "framer-motion";

// 3D Tilt Effect Container for Pillars Card
function TiltCard({ children }: { children: React.ReactNode }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="bg-card-bg border border-border-subtle rounded-2xl p-8 relative shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-default"
    >
      <div style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Ambient Mouse Glow Spotlight setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const ambientGlow = useMotionTemplate`radial-gradient(700px circle at ${mouseX}px ${mouseY}px, rgba(212, 163, 89, 0.045), transparent 75%)`;

  // Scroll linked SVG Line Drawing
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 300, damping: 50 });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const narrativeText = "I engineer high-throughput backend services and real-time analytics pipelines. From indexing millions of social feed records using Java, Spring Boot, and Elasticsearch, to building secure gateways with AWS, I build server-side systems designed for performance and reliability.";

  return (
    <section 
      id="about" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="pt-24 pb-12 md:pt-32 md:pb-16 bg-background border-t border-border-subtle overflow-hidden relative"
    >
      {/* Ambient Moving Spotlight Background */}
      <motion.div 
        className="pointer-events-none absolute -inset-px opacity-100 transition-opacity duration-300"
        style={{ background: ambientGlow }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8"
        >
          {/* Left Column: Heading and Summary (Col span 4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
            <motion.span 
              variants={itemVariants}
              className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block mb-3"
            >
              Philosophy & Tech Stack
            </motion.span>
            
            <motion.h2 
              variants={itemVariants}
              className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-foreground"
            >
              Quiet engineering. <br />
              Intelligent scale.
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
              style={{ originX: 0 }}
              className="w-12 h-[1px] bg-foreground mt-6 hidden lg:block"
            />
          </div>

          {/* Right Column: Narrative content (Col span 8) */}
          <div className="lg:col-span-8 space-y-12 relative">
            
            {/* Scroll-Linked SVG vertical line drawn next to narrative on desktop */}
            <div className="absolute -left-8 top-0 bottom-0 w-[2px] hidden xl:flex justify-center select-none pointer-events-none">
              <svg width="2" height="100%" viewBox="0 0 2 200" fill="none" preserveAspectRatio="none" className="h-full">
                <motion.path 
                  d="M1 0V200" 
                  stroke="var(--border-subtle)" 
                  strokeWidth="1.5" 
                  style={{ pathLength }}
                />
              </svg>
            </div>

            {/* Lead paragraph with word-by-word reveal */}
            <div className="font-heading text-lg sm:text-xl font-light leading-relaxed text-foreground flex flex-wrap gap-x-2 gap-y-1">
              {narrativeText.split(" ").map((word, wIdx) => (
                <motion.span
                  key={wIdx}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: wIdx * 0.03 }}
                >
                  {word}
                </motion.span>
              ))}
            </div>

            {/* Sub-sections of narrative */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <motion.div variants={itemVariants} className="space-y-3">
                <h3 className="font-heading text-xs font-semibold tracking-wider uppercase text-foreground">
                  Systems Core
                </h3>
                <p className="text-muted text-xs font-sans font-light leading-relaxed">
                  Java, Spring Boot, Servlets, and SQL. Automating platform operations via asynchronous background processing, scheduled batch jobs, and robust concurrency architectures.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-3">
                <h3 className="font-heading text-xs font-semibold tracking-wider uppercase text-foreground">
                  Search & Cloud
                </h3>
                <p className="text-muted text-xs font-sans font-light leading-relaxed">
                  Elasticsearch, MySQL, and AWS (DynamoDB, S3, SQS, Lambda). Implementing load balancing, rate limiting, indexing pathways, and distributed database models.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-3 pt-2">
                <h3 className="font-heading text-xs font-semibold tracking-wider uppercase text-foreground">
                  Outreach & Leadership
                </h3>
                <p className="text-muted text-xs font-sans font-light leading-relaxed">
                  Leading a community of 150K+ developers. Mentoring students and delivering technical sessions covering thread safety, low-latency design, and distributed networks.
                </p>
              </motion.div>
            </div>

            {/* 3D Tilt Card containing Pillars */}
            <motion.div variants={itemVariants} className="perspective-[1000px] pt-4">
              <TiltCard>
                <h4 className="text-xs uppercase tracking-widest font-bold text-foreground mb-4">My Pillars</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs text-muted font-sans font-medium uppercase tracking-wider">
                  {[
                    "Predictable distributed states",
                    "Clear, documented abstractions",
                    "Performance-driven design",
                    "Technical transparency & mentoring"
                  ].map((pillar, pIdx) => (
                    <motion.li
                      key={pIdx}
                      whileHover={{ x: 6, color: "var(--foreground)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="flex items-center gap-2.5 cursor-default group"
                    >
                      <span className="w-1.5 h-1.5 bg-border-subtle group-hover:bg-foreground rounded-full transition-colors duration-200" />
                      {pillar}
                    </motion.li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
