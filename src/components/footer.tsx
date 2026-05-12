import { Link } from '@/i18n/routing';
import { Train, MapPin, Globe, ExternalLink, Mail, Heart } from 'lucide-react';

const footerLinks = {
  Platform: [
    { href: '/hubs', label: 'Premium Hubs' },
    { href: '/live', label: 'Live Status' },
    { href: '/accessibility', label: 'Accessibility' },
    { href: '/developers', label: 'Developers' },
  ],
  Resources: [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
  Emergency: [
    { href: 'tel:139', label: 'Railway Helpline: 139' },
    { href: 'tel:1512', label: 'Railway Police: 1512' },
    { href: 'tel:181', label: 'Women Helpline: 181' },
    { href: 'tel:112', label: 'National Emergency: 112' },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-stone-950 text-stone-300 pt-20 pb-8 mt-0 overflow-hidden">
      {/* Decorative top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-green-950/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-2 rounded-xl shadow-lg shadow-green-600/20 group-hover:shadow-green-600/40 transition-shadow">
                <Train className="h-5 w-5 text-white" />
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                Station<span className="text-green-500">Sense</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed mb-6">
              India&apos;s premier AI-powered railway intelligence platform. Real-time insights,
              accessibility guidance, and smart travel assistance for 8,500+ stations nationwide.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 transition-colors text-stone-400 hover:text-white"
                aria-label="GitHub"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 transition-colors text-stone-400 hover:text-white"
                aria-label="LinkedIn"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="mailto:support@stationsense.in"
                className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 transition-colors text-stone-400 hover:text-white"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-xs text-stone-500 mb-4 uppercase tracking-[0.15em]">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-stone-400 hover:text-green-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-500 flex items-center gap-1.5">
            &copy; {new Date().getFullYear()} StationSense. Built with{' '}
            <Heart className="h-3 w-3 text-red-500 inline" /> by{' '}
            <span className="text-stone-400 font-medium">Team StationSense</span>
          </p>
          <div className="flex items-center gap-1.5 text-xs text-stone-600">
            <MapPin className="h-3 w-3" />
            Made in India for Indian Railways
          </div>
        </div>
      </div>
    </footer>
  );
}
