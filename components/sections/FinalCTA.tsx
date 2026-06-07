"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section
      id="cta"
      className="section-padding relative overflow-hidden"
      aria-label="Call to action"
    >
      {/* Background effects */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,255,65,0.15) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-boost-green/30 bg-boost-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-boost-green">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Limited Launch Offer
          </div>

          <h2 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            READY TO{" "}
            <span className="text-gradient">BOOST</span>
            <br />
            YOUR PERFORMANCE?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/50 leading-relaxed">
            Join thousands of high performers who&apos;ve made the switch to
            clean, crash-free energy. Your peak starts with one sip.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#" size="lg">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              Order Now
            </Button>
            <Button href="#flavors" variant="outline" size="lg">
              View Flavors
            </Button>
          </div>

          <p className="mt-6 text-sm text-white/30">
            Free shipping on orders over $35 · 30-day satisfaction guarantee
          </p>
        </motion.div>
      </div>
    </section>
  );
}
