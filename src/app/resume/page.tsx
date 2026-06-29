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
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-b-subtle pb-8 print:pb-4">
            <div className="space-y-2">
              {/* Only shown in print format */}
              <h1 className="hidden print:block font-heading text-3xl font-semibold tracking-tight text-black">
                Moode Dinesh Kaarthik
              </h1>
              <p className="font-heading text-xl font-light text-foreground print:text-sm print:font-semibold">
                Backend Software Engineer
              </p>
              <p className="text-muted text-xs font-sans font-light leading-relaxed max-w-xl print:text-[10px] print:leading-snug">
                Backend Software Engineer with nearly 2 years of experience building and scaling production-grade backend systems for a product-based media intelligence platform processing millions of social media and news records.
              </p>
            </div>
            
            {/* Contact details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 text-xs font-mono text-muted print:text-[10px] print:grid-cols-3 print:w-full print:border-t print:border-neutral-200 print:pt-2">
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                kaarthik9493@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                Hyderabad, India
              </span>
              <span className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                dineshkaarthik.com
              </span>
              <span className="flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                linkedin.com/in/dinesh-kaarthik-885015213
              </span>
              <span className="flex items-center gap-2">
                <Github className="w-3.5 h-3.5 text-foreground print:w-3 print:h-3" />
                github.com/dineshkaarthikmoode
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
                    Software Engineer – Backend
                  </h3>
                  <p className="text-xs text-muted font-sans font-medium">Locus Elite</p>
                </div>
                <span className="text-xs text-muted font-mono print:text-[10px]">Sep 2024 – Present</span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-xs text-muted font-sans font-light leading-relaxed print:text-[10px] print:leading-snug">
                <li>Designed and engineered scalable backend services powering a media intelligence platform that ingests, indexes, and analyzes millions of records from news and social platforms.</li>
                <li>Built and optimized core modules for User Activity Tracking, Real-Time Spike Alerting, and posts Virality Growth Detection velocity.</li>
                <li>Implemented 24/7 background monitoring services with automated hourly email alerts for failed API calls and runtime errors, improving system reliability.</li>
                <li>Designed and implemented a central authentication system using Servlet Filters, validating every API request and securely managing authentication data with AWS DynamoDB.</li>
                <li>Managed Linux-based production deployments using PuTTY, handling background jobs, process monitoring, and log debugging.</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4 print:space-y-2">
            <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-foreground print:text-[10px] print:border-b print:border-neutral-300 print:pb-1">
              Education
            </h2>
            <div className="space-y-4 print:space-y-2">
              <div className="flex justify-between items-start text-sm">
                <div>
                  <h3 className="font-heading font-semibold text-foreground print:text-xs">
                    B.Tech in Computer Science & Engineering
                  </h3>
                  <p className="text-xs text-muted font-sans">Vishnu Institute of Technology, Bhimavaram | CGPA: 8.51</p>
                </div>
                <span className="text-xs text-muted font-mono print:text-[10px]">2020 – 2024</span>
              </div>
              <div className="flex justify-between items-start text-sm pt-2 print:pt-0">
                <div>
                  <h3 className="font-heading font-semibold text-foreground print:text-xs">
                    Intermediate Education (PCM)
                  </h3>
                  <p className="text-xs text-muted font-sans">Sri Masters Junior College, Anantapur | GPA: 9.19</p>
                </div>
                <span className="text-xs text-muted font-mono print:text-[10px]">2018 – 2020</span>
              </div>
              <div className="flex justify-between items-start text-sm pt-2 print:pt-0">
                <div>
                  <h3 className="font-heading font-semibold text-foreground print:text-xs">
                    SSC (Secondary School Certificate)
                  </h3>
                  <p className="text-xs text-muted font-sans">Sri Lakshmi Venkateswara Vidyalayam, Anantapur | GPA: 9.5</p>
                </div>
                <span className="text-xs text-muted font-mono print:text-[10px]">2017 – 2018</span>
              </div>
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
                  Java, SQL, Python, JavaScript
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1 uppercase tracking-wider text-[10px] print:text-[9px]">Frameworks & DB</h4>
                <p className="text-muted font-sans font-light leading-relaxed">
                  Spring Boot, Java Servlets, REST APIs, JDBC, MySQL, DynamoDB, Elasticsearch
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1 uppercase tracking-wider text-[10px] print:text-[9px]">Core & Tools</h4>
                <p className="text-muted font-sans font-light leading-relaxed">
                  OOP, Data Structures, Multithreading, Distributed Systems, Performance Optimization, AWS (S3, SQS, Lambda, DynamoDB), Git, Maven, Linux, Postman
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
              <li>**Technical Content Creator (150K+ Community)**: Created and published long-form and short-form tech tutorials, building a community of 150,000+ followers with millions of views globally.</li>
              <li>**Technical & Cultural Coordinator (VIT 2022-2024)**: Organized 10+ tech and cultural events attended by 500+ students, and mentored 1,000+ peers on programming and DSA interviews.</li>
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
