"use client";

import { motion } from "framer-motion";
import { ArrowDown, ShoppingBag } from "lucide-react";
import Button from "@/components/ui/Button";
import Particles from "@/components/ui/Particles";
import ProductCan from "@/components/ui/ProductCan";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-dark" aria-hidden="true" />
      <Particles />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,65,0.3) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-4 pt-32 pb-20 sm:px-6 lg:flex-row lg:gap-8 lg:px-8 lg:pt-24">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-block rounded-full border border-boost-green/30 bg-boost-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-boost-green">
              Fuel Your Peak Performance
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl font-black leading-none tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            <span className="text-white">UNLEASH</span>
            <br />
            <span className="text-gradient">YOUR ENERGY</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg text-white/60 leading-relaxed lg:text-xl"
          >
            BOOST delivers clean energy, sharp focus, and peak performance
            without the crash.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button href="#cta" size="lg">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              Buy Now
            </Button>
            <Button href="#features" variant="outline" size="lg">
              Learn More
            </Button>
          </motion.div>
        </div>

        {/* Product can */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative flex flex-1 items-center justify-center"
        >
          <ProductCan />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 transition-colors hover:text-boost-green"
        aria-label="Scroll to learn more"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      </motion.a>
    </section>
  );
}
