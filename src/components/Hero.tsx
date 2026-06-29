"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useInView, useSpring } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Github, Linkedin, Mail, Youtube, Instagram } from "lucide-react";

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

const socialChannels = [
  {
    name: "GitHub",
    url: "https://github.com/dineshkaarthikmoode",
    icon: <Github className="w-5 h-5" />,
    hoverClass: "hover:bg-[#181717] hover:border-[#181717] hover:text-white"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/dinesh-kaarthik-885015213/",
    icon: <Linkedin className="w-5 h-5" />,
    hoverClass: "hover:bg-[#0077B5] hover:border-[#0077B5] hover:text-white"
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@KaarthikForU",
    icon: <Youtube className="w-5 h-5" />,
    hoverClass: "hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/kaarthikforu/",
    icon: <Instagram className="w-5 h-5" />,
    hoverClass: "hover:bg-[#E4405F] hover:border-[#E4405F] hover:text-white"
  },
  {
    name: "Email",
    url: "mailto:kaarthik9493@gmail.com",
    icon: <Mail className="w-5 h-5" />,
    hoverClass: "hover:bg-[#D14836] hover:border-[#D14836] hover:text-white"
  }
];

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

  // Parallax shift offsets
  const imageTranslateX = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);
  const imageTranslateY = useTransform(mouseY, [-0.5, 0.5], [-15, 15]);

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col pt-28 lg:pt-36 pb-14 lg:pb-16 overflow-hidden bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex-grow grid grid-cols-1 lg:grid-cols-12 items-center z-20">
        {/* Left Column: Metrics, Heading, description (spanned layout) */}
        <div className="lg:col-span-7 flex flex-col space-y-8 lg:space-y-10">
          
          {/* Top Metrics Block (Slightly larger vertical gap below Navigation) */}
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
                Years experience
              </p>
            </div>
            <div>
              <p className="font-heading text-4xl sm:text-5xl font-light text-foreground">
                +<NumberTicker value={150} />K
              </p>
              <p className="text-[9px] uppercase tracking-widest text-muted mt-1 leading-snug font-semibold">
                Developer reach
              </p>
            </div>
            <div>
              <p className="font-heading text-4xl sm:text-5xl font-light text-foreground">
                <NumberTicker value={15} />+
              </p>
              <p className="text-[9px] uppercase tracking-widest text-muted mt-1 leading-snug font-semibold">
                Technical sessions
              </p>
            </div>
          </motion.div>

          {/* Center Editorial Title & Description (Restored huge typography scale) */}
          <div className="space-y-6 lg:space-y-8 pt-4 lg:pt-0">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="font-heading text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tight leading-[0.95] text-foreground"
              >
                Hello
              </motion.h1>
            </div>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="text-muted text-sm sm:text-base lg:text-lg font-light leading-relaxed max-w-lg font-sans"
            >
              I am Moode Dinesh Kaarthik — a Backend Software Engineer with nearly 2 years of experience building and scaling production-grade backend systems, real-time analytics pipelines, and secure cloud-native applications. I am also a tech content creator reaching a community of 150K+ developers globally.
            </motion.p>

            {/* Handshake Social Gateway Link Wrapper */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-center gap-6 mt-4 lg:mt-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted flex items-center gap-2 select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                ESTABLISH HANDSHAKE //
              </span>
              <div className="flex items-center gap-4">
                {socialChannels.map((channel) => (
                  <a
                    key={channel.name}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-11 h-11 rounded-full border border-border-subtle bg-card-bg flex items-center justify-center text-muted hover:-translate-y-1 transition-all duration-300 scale-100 hover:scale-105 ${channel.hoverClass}`}
                    aria-label={channel.name}
                  >
                    {channel.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Centered Bouncing Scroll Arrow at the bottom-middle (repositioned above the taskbar) */}
      <div className="absolute bottom-10 md:bottom-14 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-center">
        <motion.button
          onClick={handleScrollDown}
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-10 h-10 rounded-full border border-border-subtle bg-card-bg hover:bg-hover-bg flex items-center justify-center text-muted hover:text-foreground hover:border-foreground/30 transition-colors duration-300 cursor-pointer shadow-sm"
          aria-label="Scroll down"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Right Column: Massive Seamless Portrait Image */}
      <div className="absolute right-0 bottom-0 w-full lg:w-[50%] h-[60%] lg:h-[95%] pointer-events-none z-10 flex items-end justify-end">
        <div className="relative w-full h-full flex items-end justify-end pr-6 lg:pr-12">
          <div className="relative w-full h-[85%] lg:h-[95%] max-w-[550px] aspect-[4/5] lg:aspect-auto overflow-hidden">
            <Image
              src="/dinesh_profile_v5.png"
              alt="Dinesh Kaarthik Portrait"
              fill
              priority
              className="object-contain object-top scale-[1.12] origin-top pointer-events-none"
              sizes="(max-w-1024px) 100vw, 550px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
