"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform, useMotionTemplate, Variants } from "framer-motion";
import { Users, Presentation, BookOpen, GraduationCap } from "lucide-react";

interface Metric {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

const metrics: Metric[] = [
  {
    icon: <Users className="w-5 h-5" />,
    value: 150,
    suffix: "K+",
    label: "Developer Community",
    description: "Built a global audience of developers seeking to master backend engineering, microservices, and clean code practices."
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    value: 15,
    suffix: "M+",
    label: "Video Views",
    description: "Authored technical content, systems architectures breakdowns, and coding courses that have accumulated millions of views."
  },
  {
    icon: <Presentation className="w-5 h-5" />,
    value: 50,
    suffix: "+",
    label: "Speaking & Workshops",
    description: "Delivered technical sessions, live coding masterclasses, and bootcamps on distributed databases and system scalability."
  },
  {
    icon: <GraduationCap className="w-5 h-5" />,
    value: 10,
    suffix: "K+",
    label: "Students Mentored",
    description: "Designed curriculum and guided aspiring programmers directly, helping hundreds secure backend engineering roles."
  }
];

function NumberTicker({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 90,
  });
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, value, isInView]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toString();
      }
    });
  }, [springValue]);

  return <span ref={ref} className="tabular-nums">0</span>;
}

// Vercel-Style Spotlight Card tracking mouse coordinates
function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Radial Gradient follow
  const background = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(17, 17, 17, 0.06), transparent 80%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden rounded-2xl border border-border-subtle bg-card-bg p-8 transition-colors duration-300 hover:border-foreground/30 group ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"
        style={{ background }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default function Creator() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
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
    <section id="creator" className="py-24 md:py-32 bg-background border-t border-border-subtle overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8"
        >
          {/* Left Column: Heading and Narrative (Col span 4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
            <motion.span 
              variants={itemVariants}
              className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block mb-3"
            >
              Leadership & Education
            </motion.span>
            <motion.h2 
              variants={itemVariants}
              className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-foreground"
            >
              Mastery Through <br />
              Education
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-muted text-sm font-sans font-light mt-4 max-w-sm leading-relaxed"
            >
              I treat tech education as an engineering discipline. Explaining complex concurrency problems, distributed database states, and thread scheduling patterns to thousands of engineers forces an absolute precision in my own understanding.
            </motion.p>
          </div>

          {/* Right Column: Grid of stats (Col span 8) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {metrics.map((metric, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="perspective-[1000px]"
              >
                <SpotlightCard className="h-full flex flex-col justify-between hover:bg-hover-bg/30">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-background border border-border-subtle flex items-center justify-center text-foreground mb-6 group-hover:-translate-y-1 transition-transform duration-300">
                      {metric.icon}
                    </div>
                    <h3 className="font-heading text-4xl sm:text-5xl font-light text-foreground tracking-tight mb-2">
                      <NumberTicker value={metric.value} />{metric.suffix}
                    </h3>
                    <p className="text-xs uppercase tracking-wider font-semibold text-foreground mb-3">
                      {metric.label}
                    </p>
                  </div>
                  <p className="text-muted text-xs font-sans font-light leading-relaxed">
                    {metric.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
