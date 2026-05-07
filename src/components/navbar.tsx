'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, MapPin, Menu, X, Train, Accessibility, Star, Code2, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/hubs', label: 'Premium Hubs', icon: Star },
  { href: '/live', label: 'Live Status', icon: Radio },
  { href: '/accessibility', label: 'Accessibility', icon: Accessibility },
  { href: '/developers', label: 'Developers', icon: Code2 },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 dark:bg-stone-950/90 backdrop-blur-xl border-b border-stone-200/50 dark:border-stone-800/50 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-1.5 rounded-xl group-hover:scale-105 transition-transform shadow-lg shadow-green-600/20">
                <Train className="h-5 w-5 text-white" />
              </div>
              <span className={`font-heading font-bold text-xl tracking-tight transition-colors ${
                scrolled
                  ? 'text-stone-900 dark:text-white'
                  : 'text-white'
              }`}>
                Station<span className="text-green-500">Sense</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium px-4 py-2 rounded-xl transition-all ${
                  scrolled
                    ? 'text-stone-600 dark:text-stone-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                    : 'text-stone-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link href="/">
              <button className={`hidden md:flex p-2 rounded-xl transition-all ${
                scrolled
                  ? 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  : 'text-stone-200 hover:bg-white/10'
              }`}>
                <Search className="h-5 w-5" />
              </button>
            </Link>
            <button
              className={`md:hidden p-2 rounded-xl transition-all ${
                scrolled
                  ? 'text-stone-600 dark:text-stone-300'
                  : 'text-white'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 dark:bg-stone-950/95 backdrop-blur-xl border-t border-stone-200 dark:border-stone-800 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors"
                >
                  <link.icon className="h-5 w-5 text-green-600" />
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
