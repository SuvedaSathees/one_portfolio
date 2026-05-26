"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function NavLink({
  href,
  label,
  isActive,
  onClick,
  layout = "desktop",
}: {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
  layout?: "desktop" | "mobile";
}) {
  const isDesktop = layout === "desktop";

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative outline-none transition-colors duration-500 ${
        isDesktop
          ? "px-4 py-2 text-[13px] font-medium tracking-[0.12em]"
          : "block py-4 text-[15px] font-medium tracking-[0.08em]"
      } ${
        isActive
          ? "text-white"
          : "text-white/45 hover:text-white/90"
      }`}
    >
      <span className="relative z-10">{label}</span>

      {isDesktop && isActive && (
        <motion.span
          layoutId="nav-active-underline"
          className="absolute bottom-1 left-3 right-3 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
          transition={{ type: "spring", stiffness: 380, damping: 36 }}
        />
      )}

      {isDesktop && !isActive && (
        <span className="absolute bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent transition-all duration-500 ease-out group-hover:w-[calc(100%-1.5rem)] group-hover:opacity-100 opacity-0" />
      )}

      {isDesktop && (
        <span className="pointer-events-none absolute inset-0 rounded-full bg-white/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      )}
    </a>
  );
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="pointer-events-auto mx-auto flex w-full max-w-7xl justify-end px-6 pt-4 md:px-12 md:pt-5"
      >
        <motion.nav
          aria-label="Main navigation"
          animate={{
            boxShadow: isScrolled
              ? "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)"
              : "0 4px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
          transition={{ duration: 0.5, ease: EASE }}
          className={`nav-glass relative max-w-fit transition-[background,border-color,backdrop-filter] duration-700 ease-out ${
            isScrolled || isMobileMenuOpen ? "nav-glass--scrolled" : ""
          }`}
        >
          <div className="flex items-center justify-center gap-0.5 px-1.5 py-1.5 sm:gap-1 sm:px-2">
            <div className="hidden items-center md:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={activeSection === link.id}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors duration-500 hover:bg-white/[0.06] hover:text-white md:hidden"
            >
              <span className="sr-only">Menu</span>
              <div className="flex w-[18px] flex-col items-center justify-center gap-[5px]">
                <motion.span
                  animate={
                    isMobileMenuOpen
                      ? { rotate: 45, y: 6 }
                      : { rotate: 0, y: 0 }
                  }
                  className="block h-px w-full origin-center bg-white/90"
                  transition={{ duration: 0.35, ease: EASE }}
                />
                <motion.span
                  animate={
                    isMobileMenuOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  className="block h-px w-full bg-white/90"
                  transition={{ duration: 0.25, ease: EASE }}
                />
                <motion.span
                  animate={
                    isMobileMenuOpen
                      ? { rotate: -45, y: -6 }
                      : { rotate: 0, y: 0 }
                  }
                  className="block h-px w-full origin-center bg-white/90"
                  transition={{ duration: 0.35, ease: EASE }}
                />
              </div>
            </button>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="overflow-hidden border-t border-white/[0.06] md:hidden"
              >
                <div className="flex flex-col px-3 pb-3 pt-1">
                  {NAV_LINKS.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ delay: i * 0.05, duration: 0.35, ease: EASE }}
                    >
                      <NavLink
                        href={link.href}
                        label={link.label}
                        isActive={activeSection === link.id}
                        onClick={closeMenu}
                        layout="mobile"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </motion.div>
    </header>
  );
}
