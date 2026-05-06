import Link from 'next/link';
import { MapPin } from 'lucide-react';

const footerLinks = {
  Platform: [
    { href: '/hubs', label: 'Top Hubs' },
    { href: '/live', label: 'Live Status' },
    { href: '/accessibility', label: 'Accessibility' },
  ],
  Company: [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400">
                StationSense
              </span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-sm leading-relaxed">
              India&apos;s premier railway station intelligence platform. Real-time insights, accessibility guidance, and traveler assistance for 8,000+ stations.
            </p>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 mb-3 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-zinc-500 hover:text-emerald-600 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 text-center text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} StationSense. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
