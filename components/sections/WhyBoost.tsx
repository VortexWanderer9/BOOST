"use client";

import { motion } from "framer-motion";
import { Zap, Target, Shield, Sparkles } from "lucide-react";
import { FEATURES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap = {
  Zap: Zap,
  Target: Target,
  Shield: Shield,
  Sparkles: Sparkles,
};

export default function WhyBoost() {
  return (
    <section
      id="features"
      className="section-padding relative"
      aria-label="Why BOOST"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why BOOST"
          title="Engineered for Peak Performance"
          description="Every ingredient is chosen for a reason. No fillers, no compromises — just pure, powerful energy."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group glass glass-hover rounded-2xl p-6 lg:p-8"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-boost-green/10 transition-colors group-hover:bg-boost-green/20">
                  <Icon
                    className="h-6 w-6 text-boost-green"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-white/50 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
