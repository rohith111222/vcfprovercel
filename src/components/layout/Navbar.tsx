"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, cn, SITE_CONFIG } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  const isAdmin = pathname?.startsWith("/admin");
  if (isAdmin) return null;

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.43, 0.195, 0.02, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "glass py-3" : "py-6 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-md bg-[#ecb221] opacity-90 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute inset-0 flex items-center justify-center text-[#0c0c0c] font-display font-semibold text-sm leading-none">V</span>
            </div>
            <span className="font-display text-xl font-medium tracking-tight text-[#f0ece4] group-hover:text-[#ecb221] transition-colors duration-300">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.href} href={item.href} active={pathname === item.href}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/blog"
              className="text-sm font-medium px-4 py-2 rounded-full border border-[rgba(255,255,255,0.12)] hover:border-[#ecb221] hover:text-[#ecb221] transition-all duration-300 text-[#888]"
            >
              Latest Posts
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] hover:border-[#ecb221] transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={18} className="text-[#f0ece4]" />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={18} className="text-[#f0ece4]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.43, 0.195, 0.02, 1] }}
            className="fixed inset-0 z-40 bg-[#0c0c0c]/98 backdrop-blur-xl flex flex-col"
          >
            {/* Header spacer */}
            <div className="h-20" />
            <nav className="flex-1 flex flex-col items-center justify-center gap-2 px-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4, ease: [0.43, 0.195, 0.02, 1] }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "block text-4xl font-display font-medium py-3 text-center transition-colors duration-300",
                      pathname === item.href ? "text-[#ecb221]" : "text-[#f0ece4] hover:text-[#ecb221]"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="p-8 text-center">
              <p className="text-[#555] text-sm font-body">© 2025 {SITE_CONFIG.name}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "relative text-sm font-medium transition-colors duration-300 amber-line",
        active ? "text-[#ecb221] active" : "text-[#888] hover:text-[#f0ece4]"
      )}
    >
      {children}
    </Link>
  );
}
