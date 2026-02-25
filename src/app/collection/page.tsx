"use client";

import { useState } from "react";
import FilterBar from "@/components/FilterBar";
import ShoeGrid from "@/components/ShoeGrid";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";
import { getShoesByCategory } from "@/data/shoes";

export default function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredShoes = getShoesByCategory(activeCategory);

  return (
    <PageTransition>
      <div className="pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-3">
              Collection
            </h1>
            <p className="text-gray-500 text-lg mb-10">
              Browse our complete range of premium footwear
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="mb-10">
              <FilterBar
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            </div>
          </ScrollReveal>

          <ShoeGrid shoes={filteredShoes} />
        </div>
      </div>
    </PageTransition>
  );
}
