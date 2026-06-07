"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProductCanProps {
  color?: string;
  accentColor?: string;
  flavorName?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function ProductCan({
  color = "#00ff41",
  accentColor = "#39ff14",
  flavorName = "BOOST",
  className,
  size = "lg",
}: ProductCanProps) {
  const sizeClasses = {
    sm: "h-48 w-24",
    md: "h-64 w-32",
    lg: "h-80 w-40 sm:h-96 sm:w-44",
  };

  return (
    <motion.div
      className={cn("relative", sizeClasses[size], className)}
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-40"
        style={{ background: `radial-gradient(circle, ${color}40, transparent 70%)` }}
        aria-hidden="true"
      />

      {/* Can body */}
      <div className="relative h-full w-full">
        {/* Top rim */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-3 w-[90%] rounded-t-full"
          style={{
            background: `linear-gradient(180deg, #c0c0c0, #808080)`,
          }}
        />

        {/* Main can */}
        <div
          className="absolute top-2 left-1/2 -translate-x-1/2 h-[calc(100%-8px)] w-[85%] rounded-lg overflow-hidden"
          style={{
            background: `linear-gradient(180deg, ${color}20 0%, #0a0a0a 30%, #0a0a0a 70%, ${color}10 100%)`,
            boxShadow: `0 0 30px ${color}30, inset 0 0 20px ${color}10`,
          }}
        >
          {/* Highlight stripe */}
          <div
            className="absolute left-[15%] top-0 h-full w-[8%] opacity-20"
            style={{ background: `linear-gradient(180deg, white, transparent)` }}
          />

          {/* Brand text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <span
              className="font-display text-2xl font-black tracking-widest sm:text-3xl"
              style={{ color }}
            >
              BOOST
            </span>
            <div
              className="mt-2 h-0.5 w-12 rounded-full"
              style={{ background: accentColor }}
            />
            <span className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-white/60 sm:text-xs">
              {flavorName}
            </span>
            <span className="mt-1 text-[8px] uppercase tracking-wider text-white/40">
              Energy Drink
            </span>
          </div>

          {/* Bottom accent */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1"
            style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
          />
        </div>

        {/* Condensation drops */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: `${3 + (i % 3)}px`,
              height: `${5 + (i % 4)}px`,
              left: `${20 + i * 12}%`,
              top: `${30 + (i % 5) * 10}%`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    </motion.div>
  );
}
