"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Mail, Linkedin, Github, Twitter, Download, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      
      // Reset status after a few seconds
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }, 1500);
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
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
    <section id="contact" className="py-24 md:py-32 bg-background border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8"
        >
          {/* Left Column: CTA Info (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-muted block">
                Get in touch
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-foreground">
                Let&apos;s build <br />
                something solid.
              </h2>
              <p className="text-muted text-sm font-sans font-light max-w-sm leading-relaxed">
                Looking for a backend engineer who can own microservice systems, optimize databases, and lead teams through excellent communication? I would love to connect.
              </p>
            </div>

            {/* Actions & Socials */}
            <div className="space-y-8">
              {/* Resume download block */}
              <div>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-3 border border-border-subtle bg-card-bg hover:bg-hover-bg transition-colors text-xs font-mono uppercase tracking-wider text-foreground rounded-xl"
                >
                  <Download className="w-4 h-4" />
                  Download Curriculum Vitae
                </a>
              </div>

              {/* Direct Info */}
              <div className="space-y-3 font-sans text-sm">
                <a
                  href="mailto:dineshkaarthik.dev@gmail.com"
                  className="flex items-center gap-3 text-muted hover:text-foreground transition-colors"
                >
                  <Mail className="w-4 h-4 text-foreground" />
                  dineshkaarthik.dev@gmail.com
                </a>
              </div>

              {/* Social Channels */}
              <div className="flex items-center space-x-6">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card-bg border border-border-subtle rounded-xl text-muted hover:text-foreground hover:bg-hover-bg transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card-bg border border-border-subtle rounded-xl text-muted hover:text-foreground hover:bg-hover-bg transition-all duration-300"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card-bg border border-border-subtle rounded-xl text-muted hover:text-foreground hover:bg-hover-bg transition-all duration-300"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (Col span 7) */}
          <div className="lg:col-span-7 bg-card-bg border border-border-subtle rounded-2xl p-8 md:p-12 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-8">
              <motion.div variants={itemVariants} className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-[10px] uppercase tracking-widest font-bold text-muted">
                  Your Name
                </label>
                <input
                  suppressHydrationWarning
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="border-b border-border-subtle bg-transparent text-foreground placeholder:text-muted/40 focus:border-foreground focus:outline-none py-3 text-sm transition-colors"
                  placeholder="e.g. John Doe"
                />
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-muted">
                  Email Address
                </label>
                <input
                  suppressHydrationWarning
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="border-b border-border-subtle bg-transparent text-foreground placeholder:text-muted/40 focus:border-foreground focus:outline-none py-3 text-sm transition-colors"
                  placeholder="e.g. john@example.com"
                />
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold text-muted">
                  Your Message
                </label>
                <textarea
                  suppressHydrationWarning
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="border-b border-border-subtle bg-transparent text-foreground placeholder:text-muted/40 focus:border-foreground focus:outline-none py-3 text-sm transition-colors resize-none"
                  placeholder="Describe your project, team, or opportunity..."
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <button
                  suppressHydrationWarning
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background uppercase tracking-widest text-xs font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 rounded-full border-2 border-background/30 border-t-background animate-spin" />
                  ) : submitStatus === "success" ? (
                    "Message Sent Successfully"
                  ) : (
                    <>
                      Send Message
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </motion.div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
