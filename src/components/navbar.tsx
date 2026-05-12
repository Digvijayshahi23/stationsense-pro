'use client';

import { useState, useEffect } from 'react';
import { Link } from '@/i18n/routing';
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled
        ? 'bg-stone-950/80 backdrop-blur-2xl border-b border-white/5 py-2 shadow-2xl'
        : 'bg-transparent border-b border-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center gap-3 group"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="bg-primary p-2 rounded-2xl group-hover:rotate-12 transition-all duration-500 shadow-xl shadow-primary/20">
                <Train className="h-6 w-6 text-white" />
              </div>
              <span className={`font-heading font-black text-2xl tracking-tighter transition-colors ${scrolled
                ? 'text-white'
                : 'text-white'
                }`}>
                Station<span className="text-primary">Sense</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-2xl transition-all duration-300 ${scrolled
                  ? 'text-stone-400 hover:text-white hover:bg-white/5'
                  : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className={`p-3 rounded-2xl transition-all duration-300 ${scrolled
              ? 'text-stone-400 hover:bg-white/5 hover:text-white'
              : 'text-stone-300 hover:bg-white/10 hover:text-white'
              }`}>
              <Search className="h-5 w-5" />
            </button>
            <button
              className={`md:hidden p-3 rounded-2xl transition-all duration-300 ${scrolled
                ? 'text-stone-400 hover:bg-white/5'
                : 'text-white hover:bg-white/10'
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
