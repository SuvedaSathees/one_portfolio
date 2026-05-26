"use client";

import { useEffect, useRef } from "react";
import { FRAME_COUNT, frameSrc, renderFrame } from "@/lib/sequence";

const FPS = 24;

export default function ScrollSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const activeFrame = useRef(0);
  const readyRef = useRef(false);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img?.complete || img.naturalWidth === 0) return;

    activeFrame.current = index;
    renderFrame(canvas, img);
  };

  useEffect(() => {
    let loaded = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      img.onload = () => {
        loaded++;
        if (i === 0 && canvasRef.current) {
          drawFrame(0);
        }
        if (loaded === FRAME_COUNT) {
          readyRef.current = true;
        }
      };
      imagesRef.current[i] = img;
    }
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const interval = 1000 / FPS;

      if (readyRef.current && now - lastTime >= interval) {
        const next = (activeFrame.current + 1) % FRAME_COUNT;
        drawFrame(next);
        lastTime = now;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onResize = () => drawFrame(activeFrame.current);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[#0B0B0B]/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/60 via-transparent to-[#0B0B0B]" />
    </div>
  );
}
