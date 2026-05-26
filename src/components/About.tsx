"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const SUMMARY_LINES = [
  "I'm Srimun S S — a developer crafting premium digital products from concept to launch.",
  "I ship refined frontends and full-stack features with clarity, performance, and intent.",
  "Engineering discipline meets creative execution — built for teams who value quality.",
];

const STATS = [
  { end: 50, suffix: "+", label: "Projects" },
  { end: 4, suffix: "+", label: "Experience" },
  { end: 15, suffix: "+", label: "Technologies" },
];

const PROFILE = [
  { label: "Education", value: "B.Tech Information Technology" },
  { label: "Focus", value: "Full-stack & interactive web" },
  { label: "Status", value: "Open to opportunities", highlight: true },
  { label: "Stack", value: "React · Next.js · TypeScript · Node.js" },
];

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 100}%`,
  top: `${(i * 23 + 11) % 100}%`,
  size: 1 + (i % 3),
  duration: 14 + (i % 8),
  delay: (i % 6) * 0.4,
}));

function AnimatedCounter({
  end,
  suffix,
  label,
  delay = 0,
}: {
  end: number;
  suffix: string;
  label: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let frame: number;
    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(eased * end));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    const timeout = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [inView, end, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className="text-center md:text-left"
    >
      <p className="text-4xl font-light tabular-nums tracking-tight text-white md:text-5xl">
        <span>{value}</span>
        <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
          {suffix}
        </span>
      </p>
      <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">
        {label}
      </p>
    </motion.div>
  );
}

function ProfileCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: 48, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="perspective-[1200px] lg:justify-self-end"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="about-profile-card relative overflow-hidden rounded-2xl p-7 md:p-8"
      >
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-orange-500/10" />

        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
          Profile
        </p>

        <dl className="relative mt-6 space-y-5">
          {PROFILE.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 + i * 0.08, duration: 0.5, ease: EASE }}
            >
              <dt className="text-[10px] uppercase tracking-wider text-white/35">
                {item.label}
              </dt>
              <dd
                className={`mt-1.5 text-sm leading-relaxed ${
                  item.highlight
                    ? "flex items-center gap-2 text-white/85"
                    : "text-white/70"
                }`}
              >
                {item.highlight && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                )}
                {item.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </motion.div>
    </motion.aside>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowY1 = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const glowY2 = useTransform(scrollYProgress, [0, 1], ["10%", "-14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0B]/88 py-28 backdrop-blur-md md:py-36"
    >
      {/* Parallax ambient glow */}
      <motion.div
        style={{ y: glowY1 }}
        className="pointer-events-none absolute -left-[20%] top-[10%] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]"
      />
      <motion.div
        style={{ y: glowY2 }}
        className="pointer-events-none absolute -right-[15%] bottom-[5%] h-[380px] w-[380px] rounded-full bg-orange-500/15 blur-[110px]"
      />

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-white/30"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -28, 0],
              opacity: [0.15, 0.55, 0.15],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto max-w-6xl px-6 md:px-12"
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.85, ease: EASE }}
          className="mb-16 md:mb-20"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-white/35">
            Introduction
          </p>
          <h2 className="max-w-xl text-4xl font-light tracking-tight text-white md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            About Me
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="mt-6 h-px w-24 origin-left bg-gradient-to-r from-blue-400/80 via-white/40 to-orange-400/60"
          />
        </motion.div>

        <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Summary + counters */}
          <div>
            <div className="space-y-5">
              {SUMMARY_LINES.map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.75,
                    delay: 0.12 + i * 0.14,
                    ease: EASE,
                  }}
                  className={`font-light leading-relaxed ${
                    i === 0
                      ? "text-lg text-white/85 md:text-xl"
                      : "text-base text-white/55 md:text-[17px]"
                  }`}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-14 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-12 md:gap-10"
            >
              {STATS.map((stat, i) => (
                <AnimatedCounter
                  key={stat.label}
                  end={stat.end}
                  suffix={stat.suffix}
                  label={stat.label}
                  delay={0.55 + i * 0.12}
                />
              ))}
            </motion.div>
          </div>

          <ProfileCard />
        </div>
      </motion.div>
    </section>
  );
}
