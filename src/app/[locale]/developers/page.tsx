import { ExternalLink, Globe, Mail, Heart, Code2, Train, MapPin, Zap, Brain, Shield } from 'lucide-react';
import Link from 'next/link';

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0a09] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Code2 className="h-4 w-4" /> Developers
          </div>
          <h1 className="font-heading text-5xl font-bold tracking-tight mb-4 text-stone-900 dark:text-white">
            Built by Passionate<br />
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">Engineers</span>
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            StationSense is built by a team of engineers passionate about transforming Indian railway travel through technology and AI.
          </p>
        </div>

        {/* Founder */}
        <div className="card-premium rounded-3xl p-8 mb-12">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-3xl font-heading font-bold shadow-xl shadow-green-600/20 shrink-0">
              DS
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-1">Digvijay Shahi</h2>
              <p className="text-green-600 font-medium text-sm mb-3">Founder & Lead Engineer</p>
              <p className="text-stone-500 text-sm leading-relaxed mb-4">
                Passionate about building intelligent systems that solve real-world problems. StationSense is a vision to make Indian railway travel smarter, safer, and more accessible for everyone.
              </p>
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors text-stone-600 dark:text-stone-400" aria-label="GitHub">
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors text-stone-600 dark:text-stone-400" aria-label="LinkedIn">
                  <Globe className="h-4 w-4" />
                </a>
                <a href="mailto:digvijay@stationsense.in" className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors text-stone-600 dark:text-stone-400" aria-label="Email">
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="card-premium rounded-3xl p-8 mb-12">
          <h3 className="font-heading text-2xl font-bold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
            <Heart className="h-6 w-6 text-red-500" /> Our Mission
          </h3>
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
            To transform the Indian railway travel experience by providing travelers with AI-powered intelligence — real-time station data, accessibility guidance, crowd forecasting, and smart assistance for over 8,500 stations across India.
          </p>
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
            We believe that every traveler deserves access to complete station intelligence, regardless of ability, language, or tech savviness. StationSense is built to be India&apos;s smartest railway companion.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="card-premium rounded-3xl p-8 mb-12">
          <h3 className="font-heading text-2xl font-bold text-stone-900 dark:text-white mb-6">Technology</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {['Next.js 16', 'TypeScript', 'TailwindCSS v4', 'Framer Motion', 'Shadcn/UI', 'Fuse.js', 'Zustand', 'React Query', 'Redis', 'Web Speech API', 'OpenStreetMap', 'Lucide Icons'].map((tech) => (
              <div key={tech} className="bg-stone-50 dark:bg-stone-800 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 dark:text-stone-300 text-center">
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Contributors CTA */}
        <div className="text-center">
          <p className="text-stone-500 mb-4">Want to contribute to StationSense?</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            <ExternalLink className="h-5 w-5" /> View on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
