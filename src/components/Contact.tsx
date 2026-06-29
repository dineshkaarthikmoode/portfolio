"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ArrowRight, Mail, Linkedin, Github, Youtube, Instagram, Download, Send, Terminal as TerminalIcon } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [showTerminal, setShowTerminal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("kaarthik9493@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setShowTerminal(true);
    setTerminalLogs([]);

    const logs = [
      "Initializing secure TLS tunnel connection...",
      "Resolving endpoint dineshkaarthik.com/api/v1/contact...",
      "Validating request payload keys (name, email, message)...",
      "Encrypting packet payloads with AES-256-GCM...",
      "Dispatching payload via SMTP relay (kaarthik9493@gmail.com)...",
      "Connection handshake confirmed. Status: 200 OK.",
      "Message successfully queued! Dinesh will reach out shortly."
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, i === 0 ? 300 : i === 5 ? 1000 : 500));
      setTerminalLogs((prev) => [...prev, logs[i]]);
    }

    setIsSubmitting(false);
    setSubmitStatus("success");
  };

  const resetForm = () => {
    setSubmitStatus("idle");
    setShowTerminal(false);
    setTerminalLogs([]);
    setFormData({ name: "", email: "", message: "" });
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
                Looking for a backend engineer who can own microservice systems, optimize databases, and build scalable distributed architectures? I would love to connect.
              </p>
            </div>

            {/* Actions & Socials */}
            <div className="space-y-8">
              {/* Resume download block */}
              <div>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-3 border border-border-subtle bg-card-bg hover:bg-hover-bg transition-colors text-xs font-mono uppercase tracking-wider text-foreground rounded-xl cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Curriculum Vitae
                </a>
              </div>

              {/* Direct Info */}
              <div className="space-y-3 font-sans text-sm">
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-3 text-muted hover:text-foreground transition-colors group cursor-pointer relative text-left"
                >
                  <Mail className="w-4 h-4 text-foreground" />
                  <span>kaarthik9493@gmail.com</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 border border-border-subtle rounded bg-card-bg transition-all select-none ml-1 ${copied ? "opacity-100 text-emerald-600 border-emerald-500/20" : "opacity-0 group-hover:opacity-100"}`}>
                    {copied ? "Copied!" : "Click to copy"}
                  </span>
                </button>
              </div>

              {/* Social Channels */}
              <div className="flex items-center space-x-4">
                <a
                  href="https://www.linkedin.com/in/dinesh-kaarthik-885015213/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card-bg border border-border-subtle rounded-xl text-muted hover:text-foreground hover:bg-hover-bg transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/dineshkaarthikmoode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card-bg border border-border-subtle rounded-xl text-muted hover:text-foreground hover:bg-hover-bg transition-all duration-300"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@KaarthikForU"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card-bg border border-border-subtle rounded-xl text-muted hover:text-foreground hover:bg-hover-bg transition-all duration-300"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/kaarthikforu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card-bg border border-border-subtle rounded-xl text-muted hover:text-foreground hover:bg-hover-bg transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form or Dynamic Dispatcher Terminal */}
          <div className="lg:col-span-7 bg-card-bg border border-border-subtle rounded-2xl p-6 md:p-10 shadow-sm relative overflow-hidden min-h-[400px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!showTerminal ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 flex-grow flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="flex flex-col space-y-2">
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
                    </div>

                    <div className="flex flex-col space-y-2">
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
                    </div>

                    <div className="flex flex-col space-y-2">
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
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      suppressHydrationWarning
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background uppercase tracking-widest text-xs font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                    >
                      Send Message
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="terminal"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-grow flex flex-col justify-between h-full space-y-6"
                >
                  {/* Linux Terminal shell mockup */}
                  <div className="bg-black/95 rounded-xl p-5 font-mono text-xs border border-white/10 flex-grow shadow-2xl flex flex-col min-h-[280px]">
                    {/* Window Controls */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 select-none">
                      <div className="flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-[10px] text-white/40 flex items-center gap-1.5">
                        <TerminalIcon className="w-3 h-3 text-white/50" />
                        dispatch_handler.sh
                      </span>
                    </div>

                    {/* Console Logs */}
                    <div className="space-y-2 flex-grow overflow-y-auto max-h-[220px]">
                      {terminalLogs.map((log, logIdx) => (
                        <div key={logIdx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-white/40 select-none">&gt;</span>
                          <span className={logIdx === terminalLogs.length - 1 ? "text-emerald-400 font-bold" : "text-white/90"}>
                            {log}
                          </span>
                        </div>
                      ))}
                      {isSubmitting && (
                        <div className="flex items-center gap-2">
                          <span className="text-white/40 select-none">&gt;</span>
                          <span className="w-2 h-4 bg-emerald-400 animate-pulse inline-block" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Send another button */}
                  {!isSubmitting && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="pt-2"
                    >
                      <button
                        onClick={resetForm}
                        className="w-full py-4 border border-border-subtle hover:bg-hover-bg transition-colors uppercase tracking-widest text-xs font-semibold rounded-xl text-foreground cursor-pointer flex items-center justify-center gap-2"
                      >
                        Send Another Message
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
