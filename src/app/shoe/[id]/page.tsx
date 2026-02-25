"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { getShoeById, shoes } from "@/data/shoes";
import { formatPrice } from "@/lib/utils";
import PageTransition from "@/components/PageTransition";
import ScrollReveal from "@/components/ScrollReveal";
import ShoeCard from "@/components/ShoeCard";

export default function ShoeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const shoe = getShoeById(id);

  if (!shoe) {
    notFound();
  }

  const relatedShoes = shoes
    .filter((s) => s.category === shoe.category && s.id !== shoe.id)
    .slice(0, 4);

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Back link */}
          <Link
            href="/collection"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors mb-8"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Collection
          </Link>

          {/* Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image */}
            <motion.div
              className="relative aspect-square rounded-3xl overflow-hidden bg-gray-50"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <Image
                src={shoe.image}
                alt={shoe.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>

            {/* Info */}
            <motion.div
              className="flex flex-col justify-center"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                {shoe.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-2 mb-4">
                {shoe.name}
              </h1>
              <p className="text-3xl font-bold mb-6">
                {formatPrice(shoe.price)}
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                {shoe.description}
              </p>

              {/* Colors */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider mb-3">
                  Colors
                </h3>
                <div className="flex gap-2">
                  {shoe.colors.map((color) => (
                    <span
                      key={color}
                      className="px-4 py-2 text-sm border border-gray-200 rounded-full hover:border-black transition-colors cursor-pointer"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider mb-3">
                  Sizes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {shoe.sizes.map((size) => (
                    <span
                      key={size}
                      className="w-12 h-12 flex items-center justify-center text-sm font-medium border border-gray-200 rounded-xl hover:border-black transition-colors cursor-pointer"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button className="w-full bg-black text-white py-4 rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors">
                Add to Cart
              </button>
            </motion.div>
          </div>

          {/* Related Shoes */}
          {relatedShoes.length > 0 && (
            <section className="mt-24">
              <ScrollReveal>
                <h2 className="text-3xl font-bold tracking-tight mb-8">
                  You Might Also Like
                </h2>
              </ScrollReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedShoes.map((related, index) => (
                  <ShoeCard key={related.id} shoe={related} index={index} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
