'use client';

import { ExternalLink, Globe, Mail, Heart, Code2, Train, MapPin, Zap, Brain, Shield, Sparkles, Terminal, Cpu } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PremiumCard } from '@/components/ui/PremiumCard';
import Image from 'next/image';

const TECH_STACK = [
  { name: 'Next.js 16', icon: Cpu, color: 'text-white' },
  { name: 'TypeScript', icon: Terminal, color: 'text-blue-400' },
  { name: 'Tailwind v4', icon: Zap, color: 'text-cyan-400' },
  { name: 'Framer Motion', icon: Sparkles, color: 'text-purple-400' },
  { name: 'Redis', icon: Zap, color: 'text-red-400' },
  { name: 'OpenAI/AI', icon: Brain, color: 'text-emerald-400' },
];

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-black pt-32 pb-20 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Background Decorative Elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

        {/* Header */}
        <div className="text-center mb-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6"
          >
            <Code2 className="h-4 w-4" /> Core Engineering
          </motion.div>
          <h1 className="font-heading text-6xl md:text-8xl font-black tracking-tighter mb-6 text-stone-900 dark:text-white leading-[0.9]">
            Built by Passionate<br />
            <span className="bg-gradient-to-r from-primary via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Engineers
            </span>
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            StationSense is an elite open-intelligence project dedicated to digitizing and simplifying the Indian Railway experience through high-performance AI.
          </p>
        </div>

        {/* Founder / Team */}
        <div className="grid grid-cols-1 gap-12 relative z-10">
          <PremiumCard className="p-10 md:p-12" delay={0.2}>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-3xl group-hover:bg-primary/40 transition-colors" />
                <div className="w-32 h-32 rounded-[32px] bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center text-white text-4xl font-heading font-black shadow-2xl relative z-10 border border-white/20">
                  DS
                </div>
                <div className="absolute -bottom-2 -right-2 bg-white dark:bg-stone-900 p-2 rounded-xl shadow-xl border border-stone-200 dark:border-white/10 z-20">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-4xl font-black text-stone-900 dark:text-white tracking-tight mb-1">Digvijay Shahi</h2>
                    <p className="text-primary font-black uppercase tracking-widest text-xs">Founder & Lead Architect</p>
                  </div>
                  <div className="flex items-center gap-3 justify-center">
                    {[
                      { icon: Globe, href: "#", label: "Web" },
                      { icon: Terminal, href: "#", label: "GitHub" },
                      { icon: Mail, href: "mailto:digvijay@stationsense.in", label: "Email" }
                    ].map((social, i) => (
                      <a key={i} href={social.href} className="p-3 rounded-2xl bg-stone-100 dark:bg-white/5 hover:bg-primary hover:text-white transition-all duration-300 text-stone-500">
                        <social.icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
                
                <p className="text-stone-500 text-lg leading-relaxed font-medium mb-8">
                  "StationSense is more than an app; it's a vision to bring world-class technological standards to the Indian Railway ecosystem. We build for performance, accessibility, and the 23 million travelers moving every single day."
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Lines Written', value: '140k+' },
                    { label: 'Commits', value: '1.2k' },
                    { label: 'Hubs Indexed', value: '8,500' },
                    { label: 'Coffee/Code', value: '∞' },
                  ].map((stat, i) => (
                    <div key={i} className="p-4 bg-stone-100 dark:bg-white/5 rounded-2xl border border-stone-200/50 dark:border-white/5">
                      <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mb-1">{stat.label}</p>
                      <p className="text-xl font-black text-stone-900 dark:text-white">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </PremiumCard>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <PremiumCard className="p-10" delay={0.4}>
              <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="text-2xl font-black text-stone-900 dark:text-white mb-4 tracking-tight">Our Mission</h3>
              <p className="text-stone-500 leading-relaxed font-medium">
                To transform the Indian railway travel experience by providing travelers with high-fidelity, real-time station data and AI-powered assistance.
              </p>
            </PremiumCard>

            <PremiumCard className="p-10" delay={0.5}>
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-black text-stone-900 dark:text-white mb-4 tracking-tight">Sensei's Vision</h3>
              <p className="text-stone-500 leading-relaxed font-medium">
                Collaborating with AI to ensure every station hub is accessible, safe, and navigable for everyone, regardless of language or ability.
              </p>
            </PremiumCard>
          </div>

          {/* Tech Stack Visualization */}
          <PremiumCard className="p-10" delay={0.6}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
              <h3 className="text-2xl font-black text-stone-900 dark:text-white tracking-tight">The Modern Stack</h3>
              <div className="px-4 py-2 bg-stone-100 dark:bg-white/5 rounded-xl text-xs font-black text-stone-400 tracking-widest">
                PRODUCTION READY
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
              {TECH_STACK.map((tech, i) => (
                <div key={i} className="flex flex-col items-center gap-4 group">
                  <div className="w-16 h-16 rounded-[24px] bg-stone-100 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-500 border border-transparent group-hover:border-white/20">
                    <tech.icon className={`w-8 h-8 ${tech.color} group-hover:text-white transition-colors`} />
                  </div>
                  <span className="text-xs font-black text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">{tech.name}</span>
                </div>
              ))}
            </div>
          </PremiumCard>

          {/* Call to Action */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center py-10"
          >
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse" />
              <div className="relative w-32 h-32 mx-auto">
                <Image src="/images/sensei-panda.png" alt="Sensei" fill className="object-contain" />
              </div>
            </div>
            <h3 className="text-3xl font-black text-stone-900 dark:text-white mb-4 tracking-tight">Want to contribute?</h3>
            <p className="text-stone-500 font-medium mb-10 max-w-xl mx-auto">
              Sensei is looking for passionate engineers to expand the railway intelligence network. Join our open-source mission on GitHub.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-stone-950 dark:bg-white text-white dark:text-stone-900 font-black px-10 py-5 rounded-3xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-lg tracking-tight"
            >
              <Terminal className="h-6 w-6" /> Open Terminal
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
