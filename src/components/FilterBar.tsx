"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/shoes";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterBar({
  activeCategory,
  onCategoryChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "relative px-5 py-2 text-sm font-medium rounded-full transition-colors",
            activeCategory === category
              ? "text-white"
              : "text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200"
          )}
        >
          {activeCategory === category && (
            <motion.div
              className="absolute inset-0 bg-black rounded-full"
              layoutId="filter-pill"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{category}</span>
        </button>
      ))}
    </div>
  );
}
