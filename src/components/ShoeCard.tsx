"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Shoe } from "@/data/shoes";
import { formatPrice } from "@/lib/utils";

interface ShoeCardProps {
  shoe: Shoe;
  index?: number;
}

export default function ShoeCard({ shoe, index = 0 }: ShoeCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        layout: { duration: 0.3 },
      }}
    >
      <Link href={`/shoe/${shoe.id}`}>
        <motion.div
          className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
          whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative aspect-square overflow-hidden bg-gray-50">
            <motion.div
              className="w-full h-full"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={shoe.image}
                alt={shoe.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </motion.div>
            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-medium px-3 py-1 rounded-full">
              {shoe.category}
            </span>
          </div>
          <div className="p-5">
            <h3 className="font-semibold text-lg text-gray-900 group-hover:text-black transition-colors">
              {shoe.name}
            </h3>
            <p className="text-gray-500 text-sm mt-1 line-clamp-1">
              {shoe.description}
            </p>
            <p className="text-lg font-bold mt-3">{formatPrice(shoe.price)}</p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
