"use client";

import { motion } from "framer-motion";
import { Printer, Download, Mail, Linkedin, Github, MapPin, Globe } from "lucide-react";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="py-24 md:py-32 bg-background flex-grow print:py-0 print:bg-white print:text-black">
      <div className="max-w-4xl mx-auto px-6 md:px-12 print:px-0 print:max-w-full print-full-width">
        
        {/* Screen Action Bar (hidden when printing) */}
        <div className="no-print flex items-center justify-between border-b border-border-subtle pb-6 mb-12">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block">
              Curriculum Vitae
            </span>
            <h1 className="font-heading text-3xl font-light text-foreground">
              Dinesh Kaarthik
            </h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 border border-border-subtle bg-card-bg hover:bg-hover-bg text-xs font-mono uppercase tracking-wider text-foreground rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print CV / Save PDF
            </button>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-foreground hover:opacity-95 text-xs font-mono uppercase tracking-wider text-background rounded-lg transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
          </div>
        </div>

        {/* The Resume Sheet Container */}
        <div className="space-y-10 print:space-y-6">
          {/* Header Info */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-border-subtle pb-8 print:pb-4">
            <div className="space-y-2">
              {/* Only shown in print format */}
              <h1 className="hidden print:block font-heading text-3xl font-semibold tracking-tight text-black">
                Dinesh Kaarthik
              </h1>
              <p className="font-heading text-xl font-light text-foreground print:text-sm print:font-semibold">
                Backend Software Engineer & Systems Developer
              </p>
              <p className="text-muted text-xs font-sans font-light leading-relaxed max-w-xl print:text-[10px] print:leading-snug">
                Backend Engineer specializing in Java, Spring Boot, microservices, and distributed caching systems. Tech content creator and mentor with a global audience of 150K+ developers, combining technical architecture skills with high-fidelity communication.
              </p>
            </div>
            
            {/* Contact details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 text-xs font-mono text-muted print:text-[10px] print:grid-cols-3 print:w-full print:border-t print:border-neutral-200 print:pt-2">
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                dineshkaarthik.dev@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                Bengaluru, India
              </span>
              <span className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                dineshkaarthik.com
              </span>
              <span className="flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                linkedin.com/in/dineshkaarthik
              </span>
              <span className="flex items-center gap-2">
                <Github className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                github.com/dineshkaarthik
              </span>
            </div>
          </div>

          {/* Technical Experience */}
          <div className="space-y-6 print:space-y-4">
            <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-foreground print:text-[10px] print:border-b print:border-neutral-300 print:pb-1">
              Work Experience
            </h2>

            {/* Job 1 */}
            <div className="space-y-3 print:space-y-1.5">
              <div className="flex justify-between items-start text-sm">
                <div>
                  <h3 className="font-heading font-semibold text-foreground print:text-xs">
                    Backend Software Engineer
                  </h3>
                  <p className="text-xs text-muted font-sans font-medium">Prism Distributed Systems</p>
                </div>
                <span className="text-xs text-muted font-mono print:text-[10px]">Mar 2024 - Present</span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-xs text-muted font-sans font-light leading-relaxed print:text-[10px] print:leading-snug">
                <li>Architected and deployed a multi-tenant payment backend handling 10k+ concurrent transactions using Java, Spring Boot, and PostgreSQL.</li>
                <li>Designed two-tier caching pipelines (JVM Local L1 + Redis Cluster L2), dropping API read latencies by 45% (from 180ms to 98ms).</li>
                <li>Refactored job dispatch logic using Redis queues and Spring Batch to eliminate race conditions, achieving a 3x higher execution throughput.</li>
                <li>Executed Zero-Downtime schema alterations and tuned relational execution paths in MySQL.</li>
              </ul>
            </div>

            {/* Job 2 */}
            <div className="space-y-3 print:space-y-1.5 pt-4 print:pt-1">
              <div className="flex justify-between items-start text-sm">
                <div>
                  <h3 className="font-heading font-semibold text-foreground print:text-xs">
                    Associate Backend Developer
                  </h3>
                  <p className="text-xs text-muted font-sans font-medium">Apex Tech Labs</p>
                </div>
                <span className="text-xs text-muted font-mono print:text-[10px]">Sep 2023 - Mar 2024</span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-xs text-muted font-sans font-light leading-relaxed print:text-[10px] print:leading-snug">
                <li>Built Aspect-Oriented system telemetry pipelines, reducing debug cycles for edge cases in production by 50%.</li>
                <li>Tuned relational index configurations and slow queries, boosting database execution throughput by 35%.</li>
                <li>Implemented transactional outbox patterns for reliable webhook synchronization with payment processing networks.</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4 print:space-y-2">
            <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-foreground print:text-[10px] print:border-b print:border-neutral-300 print:pb-1">
              Education
            </h2>
            <div className="flex justify-between items-start text-sm">
              <div>
                <h3 className="font-heading font-semibold text-foreground print:text-xs">
                  Bachelor of Engineering in Computer Science
                </h3>
                <p className="text-xs text-muted font-sans">VTU University</p>
              </div>
              <span className="text-xs text-muted font-mono print:text-[10px]">2020 - 2023</span>
            </div>
          </div>

          {/* Technical Skills Summary */}
          <div className="space-y-4 print:space-y-2">
            <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-foreground print:text-[10px] print:border-b print:border-neutral-300 print:pb-1">
              Technical Proficiencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs print:grid-cols-3 print:gap-4 print:text-[9px]">
              <div>
                <h4 className="font-semibold text-foreground mb-1 uppercase tracking-wider text-[10px] print:text-[9px]">Languages</h4>
                <p className="text-muted font-sans font-light leading-relaxed">
                  Java (JDK 8/17/21), SQL, Go, TypeScript, JavaScript, HTML/CSS, Bash scripting
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1 uppercase tracking-wider text-[10px] print:text-[9px]">Frameworks & DB</h4>
                <p className="text-muted font-sans font-light leading-relaxed">
                  Spring Boot, Spring Cloud, Hibernate, Spring Batch, JUnit, MySQL, PostgreSQL, Redis, MongoDB
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1 uppercase tracking-wider text-[10px] print:text-[9px]">Architecture & Tools</h4>
                <p className="text-muted font-sans font-light leading-relaxed">
                  Microservices, Distributed Systems, Kafka, AWS, Docker, Kubernetes, Prometheus, Grafana, Git
                </p>
              </div>
            </div>
          </div>

          {/* Communication & Community Achievements */}
          <div className="space-y-4 print:space-y-2">
            <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-foreground print:text-[10px] print:border-b print:border-neutral-300 print:pb-1">
              Leadership & Community Impact
            </h2>
            <ul className="list-disc list-inside space-y-1.5 text-xs text-muted font-sans font-light leading-relaxed print:text-[10px] print:leading-snug">
              <li>Created a global tech-education network of **150,000+ developers** teaching Spring Boot, microservice architectures, and distributed systems logic.</li>
              <li>Published educational tutorials and systems design breakdowns that have accumulated **Millions of views** globally.</li>
              <li>Delivered **50+ live workshops and coding seminars** covering low-latency designs and thread safety concurrency models.</li>
            </ul>
          </div>

        </div>

      </div>

      {/* Global CSS Overrides for print styles */}
      <style jsx global>{`
        @media print {
          /* Hide non-printable elements globally */
          .no-print,
          nav,
          footer,
          .fixed,
          aside {
            display: none !important;
          }
          
          /* Shift container print margins */
          body, 
          main, 
          .md\\:pl-20 {
            padding-left: 0 !important;
            margin: 0 !important;
            background: #ffffff !important;
            color: #000000 !important;
          }

          .print-full-width {
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          /* Force page margins */
          @page {
            size: A4 portrait;
            margin: 1.2cm;
          }
        }
      `}</style>
    </section>
  );
}
