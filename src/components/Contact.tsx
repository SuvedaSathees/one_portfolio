"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, ArrowRight, Check } from "lucide-react";
import { useRef, useState, useEffect } from "react";

// Custom icons since they might be missing in some lucide-react versions
const Github = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const LINKS = [
  {
    label: "Email",
    value: "itsmesrimun@gmail.com",
    href: "mailto:itsmesrimun@gmail.com",
    icon: Mail,
    color: "blue",
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/srimun/",
    href: "#",
    icon: Linkedin,
    color: "blue",
  },
  {
    label: "GitHub",
    value: "github.com/srimun",
    href: "#",
    icon: Github,
    color: "orange",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSent, setIsSent] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSent(true);
    setTimeout(() => setIsSent(false), 4000);
    if (formRef.current) formRef.current.reset();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: EASE },
    },
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#0B0B0B] py-16 md:py-20"
    >
      {/* Cinematic Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-5%] top-[-5%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="absolute bottom-[-5%] right-[-5%] h-[400px] w-[400px] rounded-full bg-orange-600/5 blur-[90px]" />
        
        {/* Floating Particles */}
        {mounted && Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/20"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.4,
            }}
            animate={{
              y: [null, "-15%", "15%"],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{
              duration: 12 + Math.random() * 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <header className="mb-10 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-3 text-[10px] font-medium uppercase tracking-[0.4em] text-white/30"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-3xl font-light tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Let's Create <br />
            <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              Something Exceptional.
            </span>
          </motion.h2>
        </header>

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          {/* Left Column: Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div>
              <motion.p
                variants={itemVariants}
                className="max-w-xs text-sm font-light leading-relaxed text-white/50 md:text-base"
              >
                Open to collaborations and new opportunities. Reach out anytime.
              </motion.p>

              <div className="mt-8 space-y-5 md:mt-12">
                {LINKS.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    variants={itemVariants}
                    className="group flex items-center gap-4 text-white/40 transition-colors hover:text-white"
                  >
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.03] ring-1 ring-white/10 transition-all duration-500 group-hover:bg-white/[0.08] group-hover:ring-white/20">
                      <link.icon className="h-5 w-5 transition-transform duration-500 group-hover:scale-110" />
                      <div className={`absolute inset-0 -z-10 rounded-xl bg-${link.color}-500/0 blur-lg transition-all duration-500 group-hover:bg-${link.color}-500/15`} />
                    </div>
                    <div>
                      <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/20">
                        {link.label}
                      </p>
                      <p className="text-[13px] font-light md:text-sm">
                        {link.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div variants={itemVariants} className="mt-12 lg:mt-0">
              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/20">
                Status
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                </span>
                <span className="text-xs font-light text-white/60">
                  Available now
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl bg-white/[0.02] p-6 ring-1 ring-white/10 backdrop-blur-xl md:p-8">
              {/* Form Gradient Border Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-40" />
              
              <form 
                ref={formRef} 
                onSubmit={handleSubmit}
                className="relative z-10 flex flex-col gap-6"
              >
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="group flex flex-col gap-1.5">
                    <label className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/30 transition-colors group-focus-within:text-blue-400">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      className="border-b border-white/10 bg-transparent pb-1 text-[13px] text-white placeholder:text-white/10 outline-none transition-colors focus:border-blue-400/50"
                    />
                  </div>
                  <div className="group flex flex-col gap-1.5">
                    <label className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/30 transition-colors group-focus-within:text-blue-400">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      className="border-b border-white/10 bg-transparent pb-1 text-[13px] text-white placeholder:text-white/10 outline-none transition-colors focus:border-blue-400/50"
                    />
                  </div>
                </div>

                <div className="group flex flex-col gap-1.5">
                  <label className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/30 transition-colors group-focus-within:text-blue-400">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell me about your project..."
                    className="resize-none border-b border-white/10 bg-transparent pb-1 text-[13px] text-white placeholder:text-white/10 outline-none transition-colors focus:border-blue-400/50"
                  />
                </div>

                <button
                  type="submit"
                  className="group relative mt-2 flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] py-4 text-[12px] font-bold text-white transition-all duration-500 hover:border-white/20 hover:bg-white/[0.08] active:scale-95"
                >
                  <span className="relative z-10">Send Message</span>
                  <Send className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  
                  {/* Subtle Luxury Glow */}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-blue-500/10 to-orange-500/10 opacity-0 transition-opacity duration-500 group-hover:btn:opacity-100" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Popup */}
      <AnimatePresence>
        {isSent && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, x: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-[100] flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0B0B0B]/80 p-4 backdrop-blur-2xl ring-1 ring-white/5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Message Sent</p>
              <p className="text-xs text-white/40">I'll get back to you soon.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
