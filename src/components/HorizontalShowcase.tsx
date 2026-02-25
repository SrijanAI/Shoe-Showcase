"use client";

import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { shoes as allShoes } from "@/data/shoes";
import { formatPrice } from "@/lib/utils";

const showcaseShoes = [allShoes[0], allShoes[7], allShoes[4], allShoes[3]];

// Per-shoe palette: bg color, radial glow color, accent color
const palettes = [
  { bg: "#0a0002", glow: "#7f0000", accent: "#ff4040" },   // Crimson Blaze
  { bg: "#00050f", glow: "#0c2a5a", accent: "#e94560" },   // Royal Shadow
  { bg: "#060606", glow: "#1c1c00", accent: "#c8ff00" },   // Electric Volt
  { bg: "#010603", glow: "#0c2212", accent: "#7dba9a" },   // Forest Sage
];

const THUMB_SIZE = 68;

export default function HorizontalShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(
      Math.floor(latest * showcaseShoes.length),
      showcaseShoes.length - 1
    );
    setActiveIndex(index);
  });

  const shoe = showcaseShoes[activeIndex];
  const p = palettes[activeIndex];

  // Split name across two lines for the big ghost text
  const words = shoe.name.split(" ");
  const half = Math.ceil(words.length / 2);
  const ghost1 = words.slice(0, half).join(" ");
  const ghost2 = words.slice(half).join(" ");

  return (
    <section
      ref={containerRef}
      className="relative"
      style={{ height: `${showcaseShoes.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* ── Background color ── */}
        <motion.div
          className="absolute inset-0"
          animate={{ backgroundColor: p.bg }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />

        {/* ── Radial glow behind shoe ── */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: `radial-gradient(ellipse 58% 70% at 65% 52%, ${p.glow}dd 0%, transparent 68%)`,
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />

        {/* ── Giant ghost typography ── */}
        <div className="absolute inset-0 flex flex-col justify-center overflow-hidden pointer-events-none select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={`ghost-${activeIndex}`}
              className="pl-6 md:pl-10 -mt-8"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {[ghost1, ghost2].filter(Boolean).map((line, i) => (
                <div
                  key={i}
                  className="font-black uppercase leading-[0.85] tracking-tight whitespace-nowrap"
                  style={{
                    fontSize: "clamp(72px, 13vw, 190px)",
                    color: "transparent",
                    WebkitTextStroke: `1.5px ${p.accent}28`,
                    textShadow: `0 0 80px ${p.accent}08`,
                  }}
                >
                  {line}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Shoe image — diagonal, positioned in right area ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`shoe-${activeIndex}`}
              className="absolute"
              style={{
                right: "-4%",
                top: "50%",
                width: "62%",
                height: "88%",
                y: "-50%",
              }}
              initial={{ opacity: 0, x: 80, rotate: -22 }}
              animate={{ opacity: 1, x: 0, rotate: -15 }}
              exit={{ opacity: 0, x: -60, rotate: -9 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={shoe.image}
                alt={shoe.name}
                fill
                className="object-contain"
                style={{
                  filter: `drop-shadow(0 40px 70px rgba(0,0,0,0.85)) drop-shadow(0 0 50px ${p.glow}99)`,
                }}
                sizes="62vw"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Top-left: year + category badge ── */}
        <div className="absolute top-0 left-0 right-0 pt-24 px-8 md:px-12 pointer-events-none z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`badge-${activeIndex}`}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <span
                className="text-xs font-bold uppercase tracking-[0.3em] px-3 py-1.5 rounded-full border"
                style={{
                  color: p.accent,
                  borderColor: `${p.accent}40`,
                  backgroundColor: `${p.accent}12`,
                }}
              >
                {shoe.category}
              </span>
              <span
                className="text-xs font-mono"
                style={{ color: `${p.accent}55` }}
              >
                ✦ 2026
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Bottom info panel ── */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-8 md:px-12 pb-8">

          {/* Shoe name + price + CTA */}
          <div className="flex items-end justify-between mb-6">
            {/* Left: name + description */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activeIndex}`}
                className="max-w-lg"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2
                  className="text-4xl md:text-5xl lg:text-[3.5rem] font-black tracking-tight uppercase leading-none mb-2"
                  style={{ color: "rgba(255,255,255,0.95)" }}
                >
                  {shoe.name}
                </h2>
                <p
                  className="text-sm leading-relaxed line-clamp-2"
                  style={{ color: "rgba(255,255,255,0.38)" }}
                >
                  {shoe.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Right: price + button */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`cta-${activeIndex}`}
                className="flex items-center gap-4 shrink-0 ml-8"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.35, delay: 0.07 }}
              >
                <span
                  className="text-3xl md:text-4xl font-black tabular-nums"
                  style={{ color: p.accent }}
                >
                  {formatPrice(shoe.price)}
                </span>
                <Link
                  href={`/shoe/${shoe.id}`}
                  className="px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-opacity hover:opacity-80 whitespace-nowrap"
                  style={{ backgroundColor: p.accent, color: p.bg }}
                >
                  View Details
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress + thumbnails */}
          <div className="flex items-center gap-5">
            <span
              className="text-xs font-mono w-12 shrink-0"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(showcaseShoes.length).padStart(2, "0")}
            </span>

            {/* Progress bar */}
            <div
              className="flex-1 h-[1px] rounded-full overflow-hidden"
              style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
            >
              <motion.div
                className="h-full rounded-full origin-left"
                style={{ scaleX: scrollYProgress, backgroundColor: p.accent }}
              />
            </div>

            {/* Thumbnails */}
            <div className="flex items-center gap-2 shrink-0">
              {showcaseShoes.map((s, i) => (
                <motion.div
                  key={s.id}
                  className="relative rounded-xl overflow-hidden shrink-0"
                  style={{ width: THUMB_SIZE, height: THUMB_SIZE }}
                  animate={{
                    opacity: i === activeIndex ? 1 : 0.3,
                    scale: i === activeIndex ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {i === activeIndex && (
                    <div
                      className="absolute inset-0 rounded-xl z-10 pointer-events-none"
                      style={{ boxShadow: `0 0 0 2px ${p.accent}` }}
                    />
                  )}
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    className="object-cover"
                    sizes="68px"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
