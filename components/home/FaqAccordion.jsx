"use client";

import Accordion from "@/components/ui/Accordion";

export default function FaqAccordion({ items = [] }) {
  return (
    <Accordion
      type="single"
      defaultOpen={0}
      items={items.map((item) => ({
        id: item.q,
        title: item.q,
        content: item.a,
      }))}
    />
  );
}
