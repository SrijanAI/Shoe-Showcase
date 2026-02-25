"use client";

import { AnimatePresence } from "framer-motion";
import ShoeCard from "./ShoeCard";
import { Shoe } from "@/data/shoes";

interface ShoeGridProps {
  shoes: Shoe[];
}

export default function ShoeGrid({ shoes }: ShoeGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence mode="popLayout">
        {shoes.map((shoe, index) => (
          <ShoeCard key={shoe.id} shoe={shoe} index={index} />
        ))}
      </AnimatePresence>
    </div>
  );
}
