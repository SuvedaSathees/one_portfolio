"use client";

import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    id: "ecommerce",
    title: "E-Commerce Experience",
    category: "Project Collection",
    description:
      "A high-performance headless storefront designed with a cinematic, motion-driven buying journey at its core. Built for premium brands seeking an immersive digital presence.",
    tech: ["Next.js", "Tailwind", "Shopify", "Framer Motion"],
    image: "/sequence/frame_0001.webp",
    color: "from-blue-600/20",
    caseStudy: "#",
    demo: "#",
  },
  {
    id: "fintech",
    title: "Fintech Dashboard",
    category: "Product Design",
    description:
      "Real-time data visualization and secure financial tooling for power users.",
    tech: ["React", "D3.js", "Node.js"],
    image: "/sequence/frame_0060.webp",
    color: "from-emerald-600/20",
    caseStudy: "#",
    demo: "#",
  },
  {
    id: "ai",
    title: "AI Interactive Assistant",
    category: "AI & Machine Learning",
    description:
      "Bridging the gap between AI and human interaction with rich 3D visuals.",
    tech: ["TypeScript", "Three.js", "OpenAI"],
    image: "/sequence/frame_0120.webp",
    color: "from-purple-600/20",
    caseStudy: "#",
    demo: "#",
  },
  {
    id: "portfolio",
    title: "Creative Portfolio",
    category: "Web Design",
    description:
      "A narrative-driven digital portfolio featuring luxury motion design.",
    tech: ["Framer Motion", "GSAP", "Canvas"],
    image: "/sequence/frame_0180.webp",
    color: "from-orange-600/20",
    caseStudy: "#",
    demo: "#",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function ProjectCard({
  project,
  isFeatured = false,
  onClick,
}: {
  project: (typeof PROJECTS)[0];
  isFeatured?: boolean;
  onClick?: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-10%" });

  const mouseX = useSpring(0, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [isFeatured ? 4 : 8, isFeatured ? -4 : -8]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [isFeatured ? -4 : -8, isFeatured ? 4 : 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      layoutId={project.id}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, ease: EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative group cursor-pointer ${isFeatured ? "col-span-full mb-12" : "col-span-1"}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.02] p-1 backdrop-blur-3xl transition-colors duration-500 group-hover:border-white/[0.15] group-hover:bg-white/[0.04]"
      >
        <div className="flex h-full w-full flex-col overflow-hidden rounded-[1.9rem] bg-[#0B0B0B]/40 lg:flex-row">
          {/* Image Section */}
          <motion.div 
            layout 
            className={`relative overflow-hidden ${isFeatured ? "lg:w-3/5" : "w-full aspect-video"}`}
          >
            <div className={`absolute inset-0 z-10 bg-gradient-to-br ${project.color} to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40`} />
            <motion.img
              layout
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-60" />
          </motion.div>

          {/* Content Section */}
          <motion.div 
            layout
            className={`relative flex flex-1 flex-col justify-between p-8 md:p-10 ${isFeatured ? "lg:p-12" : ""}`}
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-blue-400/80">
                  {project.category}
                </span>
                {isFeatured && (
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-full bg-blue-500/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-blue-400 ring-1 ring-blue-500/20"
                  >
                    Featured
                  </motion.span>
                )}
              </div>
              
              <motion.h3 
                layout
                className={`mt-4 font-light tracking-tight text-white ${isFeatured ? "text-3xl md:text-5xl" : "text-2xl"}`}
              >
                {project.title}
              </motion.h3>
              
              <motion.p 
                layout
                className={`mt-4 font-light leading-relaxed text-white/50 ${isFeatured ? "max-w-md text-base md:text-lg" : "text-sm line-clamp-2"}`}
              >
                {project.description}
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium text-white/60"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="mt-10 flex items-center gap-8">
              <a
                href={project.caseStudy}
                onClick={(e) => e.stopPropagation()}
                className="group/btn relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 transition-all duration-500 hover:border-blue-500/30 hover:bg-white/[0.08] active:scale-95"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  View Work
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-all duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 group-hover/btn:text-blue-400" />
                
                {/* Luxury Linear Glow */}
                <div className="absolute inset-0 -z-10 translate-y-full bg-gradient-to-t from-blue-500/5 to-transparent transition-transform duration-500 group-hover/btn:translate-y-0" />
              </a>
              <a
                href={project.demo}
                onClick={(e) => e.stopPropagation()}
                className="group flex items-center gap-2 text-[12px] font-medium text-white/30 transition-colors hover:text-white"
              >
                Demo <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Cinematic Inner Glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  const [featuredId, setFeaturedId] = useState(PROJECTS[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const featuredProject = PROJECTS.find((p) => p.id === featuredId)!;
  const otherProjects = PROJECTS.filter((p) => p.id !== featuredId);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative overflow-hidden bg-[#0B0B0B] py-32 md:py-48"
    >
      {/* Ambient background effects */}
      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-[10%] top-[20%] h-[600px] w-[600px] rounded-full bg-blue-600/5 blur-[140px]" />
        <div className="absolute right-[15%] top-[40%] h-[500px] w-[500px] rounded-full bg-orange-600/5 blur-[120px]" />
      </motion.div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <header className="mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.4em] text-white/30">
              Showcase
            </p>
            <h2 className="text-4xl font-light tracking-tight text-white md:text-6xl lg:text-7xl">
              Project Collection
            </h2>
            <div className="mt-10 h-px w-full bg-gradient-to-r from-white/20 via-white/5 to-transparent" />
          </motion.div>
        </header>

        <motion.div 
          layout
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {[...PROJECTS]
            .sort((a, b) => {
              if (a.id === featuredId) return -1;
              if (b.id === featuredId) return 1;
              return 0;
            })
            .map((project) => (
              <ProjectCard 
                key={project.id}
                project={project} 
                isFeatured={project.id === featuredId}
                onClick={project.id !== featuredId ? () => setFeaturedId(project.id) : undefined}
              />
            ))}
        </motion.div>
      </div>
    </section>
  );
}


