"use client";

import Hero from "@/components/Hero";
import HorizontalShowcase from "@/components/HorizontalShowcase";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Horizontal scroll shoe showcase */}
      <HorizontalShowcase />

      {/* Newsletter CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Stay in the Loop
            </h2>
            <p className="text-gray-500 text-lg mb-8">
              Get early access to new drops, exclusive deals, and style
              inspiration delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-gray-900 transition-all"
              />
              <button className="bg-black text-white px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Browse all CTA */}
      <section className="pb-24 px-6 text-center">
        <ScrollReveal>
          <Link
            href="/collection"
            className="inline-block bg-black text-white px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors"
          >
            Browse Full Collection
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}
