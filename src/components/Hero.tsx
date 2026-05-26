"use client";

import { motion } from "framer-motion";
import TypingRoles from "@/components/TypingRoles";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-60">
        <div className="absolute h-[600px] w-[600px] -translate-x-1/3 -translate-y-1/4 rounded-full bg-blue-600/30 blur-[120px]" />
        <div className="absolute h-[500px] w-[500px] translate-x-1/3 translate-y-1/4 rounded-full bg-orange-600/20 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <TypingRoles />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mb-8 text-5xl font-bold tracking-tighter text-white drop-shadow-2xl md:text-7xl lg:text-8xl"
        >
          SRIMUN S S
        </motion.h1>

      </div>

      <div className="pointer-events-none absolute inset-0 z-20 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
    </section>
  );
}
