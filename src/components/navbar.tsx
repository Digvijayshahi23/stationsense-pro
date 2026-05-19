'use client';

import { useState, useEffect } from 'react';
import { Link, useRouter, usePathname } from '@/i18n/routing';
import { Search, MapPin, Menu, X, Train, Accessibility, Star, Code2, Radio, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
];

const navLinks = [
  { href: '/hubs', key: 'hubs', icon: Star },
  { href: '/live', key: 'live', icon: Radio },
  { href: '/accessibility', key: 'accessibility', icon: Accessibility },
  { href: '/developers', key: 'developers', icon: Code2 },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  
  const locale = useLocale();
  const t = useTranslations('Navbar');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLocale = (nextLocale: string) => {
    router.replace(pathname, { locale: nextLocale });
  };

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
              <span className="font-heading font-black text-2xl tracking-tighter text-white">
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
                {t(link.key)}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4 relative">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={`p-3 rounded-2xl transition-all duration-300 flex items-center gap-2 text-xs font-black uppercase tracking-widest border border-transparent ${scrolled
                  ? 'text-stone-400 hover:bg-white/5 hover:text-white hover:border-emerald-500/20'
                  : 'text-stone-300 hover:bg-white/10 hover:text-white hover:border-white/10'
                  }`}
              >
                <Globe className="h-5 w-5 text-emerald-400" />
                <span className="hidden lg:inline">{LANGUAGES.find(l => l.code === locale)?.native || 'English'}</span>
              </button>
              
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-stone-950/95 backdrop-blur-3xl border border-emerald-500/20 rounded-2xl shadow-2xl p-2 z-[60]"
                  >
                    <div className="grid grid-cols-1 gap-1 max-h-[300px] overflow-y-auto scrollbar-hide">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            switchLocale(lang.code);
                            setLangOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                            locale === lang.code
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'text-stone-300 hover:bg-white/5 hover:text-white border border-transparent'
                          }`}
                        >
                          <span>{lang.native}</span>
                          <span className="text-[10px] opacity-50 uppercase tracking-widest">{lang.code}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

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
                  {t(link.key)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
