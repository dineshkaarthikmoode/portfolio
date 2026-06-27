"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useInView, useSpring } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

// Spring-loaded Number Ticker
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

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Subtle parallax shift for the transparent portrait
  const imageTranslateX = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);
  const imageTranslateY = useTransform(mouseY, [-0.5, 0.5], [-15, 15]);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 overflow-hidden bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex-grow grid grid-cols-1 lg:grid-cols-12 items-center z-20">
        {/* Left Column: Metrics, Heading, description (Col span 7) */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full py-6 space-y-12 lg:space-y-0">
          
          {/* Top Metrics Block with Number Tickers */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-12 sm:gap-16"
          >
            <div>
              <p className="font-heading text-4xl sm:text-5xl font-light text-foreground">
                +<NumberTicker value={2} />
              </p>
              <p className="text-[9px] uppercase tracking-widest text-muted mt-1 leading-snug font-semibold">
                Years engineering
              </p>
            </div>
            <div>
              <p className="font-heading text-4xl sm:text-5xl font-light text-foreground">
                +<NumberTicker value={150} />K
              </p>
              <p className="text-[9px] uppercase tracking-widest text-muted mt-1 leading-snug font-semibold">
                Audience size
              </p>
            </div>
            <div>
              <p className="font-heading text-4xl sm:text-5xl font-light text-foreground">
                +<NumberTicker value={10} />K
              </p>
              <p className="text-[9px] uppercase tracking-widest text-muted mt-1 leading-snug font-semibold">
                Students mentored
              </p>
            </div>
          </motion.div>

          {/* Center Editorial Title & Description */}
          <div className="space-y-8 pt-8 lg:pt-0">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="font-heading text-7xl sm:text-8xl md:text-9xl font-light tracking-tight leading-[0.95] text-foreground"
              >
                Hello
              </motion.h1>
            </div>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="text-muted text-lg sm:text-xl md:text-2xl font-light leading-relaxed max-w-xl font-sans"
            >
              I am Dinesh Kaarthik — a backend software engineer specializing in Java, Spring Boot, distributed databases, and high-concurrency systems.
            </motion.p>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex items-center gap-3 text-muted text-xs font-mono uppercase tracking-widest"
          >
            <ArrowDown className="w-4 h-4 animate-bounce" />
            <span>Scroll to explore</span>
          </motion.div>
        </div>
      </div>

      {/* Right Column: Massive Seamless Portrait Image (takes right 50% of viewport and sits flush at bottom) */}
      <div className="absolute right-0 bottom-0 w-full lg:w-[50%] h-[60%] lg:h-[95%] pointer-events-none z-10 flex items-end justify-end">
        <div className="relative w-full h-full flex items-end justify-end pr-6 lg:pr-12">
          <div className="relative w-full h-[85%] lg:h-[95%] max-w-[550px] aspect-[4/5] lg:aspect-auto overflow-hidden">
            <Image
              src="/dinesh_profile.png"
              alt="Dinesh Kaarthik Portrait"
              fill
              priority
              className="object-contain object-top scale-[1.25] origin-top pointer-events-none"
              sizes="(max-w-1024px) 100vw, 550px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
