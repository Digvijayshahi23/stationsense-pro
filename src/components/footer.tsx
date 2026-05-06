import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400">
            StationSense
          </span>
          <p className="text-sm text-zinc-500 mt-2 text-center md:text-left">
            Premium modern railway intelligence & assistance platform.
          </p>
        </div>
        
        <div className="flex space-x-6 text-sm text-zinc-500">
          <Link href="/about" className="hover:text-emerald-600 transition-colors">About</Link>
          <Link href="/privacy" className="hover:text-emerald-600 transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-emerald-600 transition-colors">Terms</Link>
          <Link href="/contact" className="hover:text-emerald-600 transition-colors">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
