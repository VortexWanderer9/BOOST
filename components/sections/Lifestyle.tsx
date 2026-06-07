"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  Gamepad2,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { LIFESTYLE_ITEMS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

const lifestyleIcons = {
  Dumbbell: Dumbbell,
  Gamepad2: Gamepad2,
  Briefcase: Briefcase,
  GraduationCap: GraduationCap,
};

export default function Lifestyle() {
  return (
    <section
      className="section-padding relative bg-boost-dark"
      aria-label="Lifestyle"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Your Lifestyle"
          title="BOOST Fits Your World"
          description="Whether you're crushing PRs, climbing ranks, closing deals, or acing exams — BOOST powers every moment."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LIFESTYLE_ITEMS.map((item, index) => {
            const Icon =
              lifestyleIcons[item.icon as keyof typeof lifestyleIcons];

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
              >
                {/* Background gradient placeholder */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
                />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-boost-black via-boost-black/40 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <motion.div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-boost-green/20 transition-colors group-hover:bg-boost-green/30"
                    whileHover={{ rotate: 5 }}
                  >
                    <Icon
                      className="h-6 w-6 text-boost-green"
                      aria-hidden="true"
                    />
                  </motion.div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/50">
                    {item.description}
                  </p>

                  {/* Hover line accent */}
                  <div className="mt-4 h-0.5 w-0 bg-boost-green transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
