"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FLAVORS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCan from "@/components/ui/ProductCan";
import Button from "@/components/ui/Button";

export default function ProductShowcase() {
  const [activeFlavor, setActiveFlavor] = useState(0);
  const flavor = FLAVORS[activeFlavor];

  return (
    <section
      id="flavors"
      className="section-padding relative overflow-hidden"
      aria-label="Product flavors"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-10 transition-colors duration-700"
        style={{
          background: `radial-gradient(ellipse at center, ${flavor.color}30, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Flavors"
          title="Choose Your Power"
          description="Three bold flavors, one uncompromising formula. Find the taste that fuels your lifestyle."
        />

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Flavor selector */}
          <div className="flex w-full flex-col gap-4 lg:w-1/2">
            {FLAVORS.map((f, index) => (
              <motion.button
                key={f.id}
                type="button"
                onClick={() => setActiveFlavor(index)}
                className={`group relative rounded-2xl p-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-boost-green ${
                  activeFlavor === index
                    ? "glass border-boost-green/40"
                    : "border border-transparent hover:border-white/10 hover:bg-white/5"
                }`}
                aria-pressed={activeFlavor === index}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="h-4 w-4 rounded-full transition-transform group-hover:scale-125"
                    style={{
                      backgroundColor: f.color,
                      boxShadow:
                        activeFlavor === index
                          ? `0 0 12px ${f.color}80`
                          : "none",
                    }}
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {f.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/50">
                      {f.description}
                    </p>
                  </div>
                </div>
                {activeFlavor === index && (
                  <motion.div
                    layoutId="flavor-indicator"
                    className="absolute left-0 top-0 h-full w-1 rounded-l-2xl"
                    style={{ backgroundColor: f.color }}
                  />
                )}
              </motion.button>
            ))}

            <Button href="#cta" className="mt-4 w-full sm:w-auto">
              Order {flavor.name}
            </Button>
          </div>

          {/* Product display */}
          <div className="flex flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={flavor.id}
                initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                transition={{ duration: 0.5 }}
              >
                <ProductCan
                  color={flavor.color}
                  accentColor={flavor.accentColor}
                  flavorName={flavor.name}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
