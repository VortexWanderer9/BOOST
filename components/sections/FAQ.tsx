"use client";

import { FAQ_ITEMS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section-padding relative"
      aria-label="Frequently asked questions"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Got Questions?"
          description="Everything you need to know about BOOST. Can't find what you're looking for? Reach out to our team."
        />

        <Accordion items={FAQ_ITEMS} />
      </div>
    </section>
  );
}
