"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/collection", label: "Collection" },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{
        backgroundColor: `rgba(255, 255, 255, ${bgOpacity.get()})`,
        backdropFilter: "blur(12px)",
      }}
    >
      <motion.div
        className="absolute inset-0 bg-white/80 backdrop-blur-xl border-b border-gray-200/50"
        style={{ opacity: bgOpacity }}
      />
      <div className="relative max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          SHOE<span className="text-gray-400">CASE</span>
        </Link>
        <div className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-black",
                pathname === link.href ? "text-black" : "text-gray-500"
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.div
                  className="h-0.5 bg-black mt-0.5"
                  layoutId="navbar-indicator"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
