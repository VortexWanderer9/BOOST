"use client";

import { motion } from "framer-motion";
import { Brain, TrendingUp, Heart, Battery } from "lucide-react";
import { BENEFITS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

const benefitIcons = [Brain, TrendingUp, Heart, Battery];

const benefitGradients = [
  "from-green-500/20 to-emerald-900/40",
  "from-blue-500/20 to-indigo-900/40",
  "from-purple-500/20 to-violet-900/40",
  "from-orange-500/20 to-amber-900/40",
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="section-padding relative bg-boost-dark"
      aria-label="Benefits"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Benefits"
          title="More Than Just Energy"
          description="BOOST is a complete performance system designed to elevate every aspect of your day."
        />

        <div className="space-y-16 lg:space-y-24">
          {BENEFITS.map((benefit, index) => {
            const Icon = benefitIcons[index];
            const isReversed = index % 2 !== 0;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col items-center gap-8 lg:gap-16 ${
                  isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                {/* Visual */}
                <div className="flex-1 w-full">
                  <div
                    className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${benefitGradients[index]}`}
                  >
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="relative flex h-24 w-24 items-center justify-center rounded-2xl glass"
                    >
                      <Icon
                        className="h-12 w-12 text-boost-green"
                        aria-hidden="true"
                      />
                    </motion.div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="glass rounded-xl px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-boost-green animate-pulse" />
                          <span className="text-xs font-medium text-white/60">
                            Performance Active
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <span className="text-sm font-semibold uppercase tracking-widest text-boost-green">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {benefit.title}
                  </h3>
                  <p className="mt-4 text-white/50 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
