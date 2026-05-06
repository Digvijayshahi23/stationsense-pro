export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight mb-8 text-zinc-900 dark:text-white">Privacy Policy</h1>
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 space-y-6 text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <p>Last updated: May 2026</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">1. Information We Collect</h2>
          <p>StationSense collects minimal personal information to provide you with the best experience. When you sign in via Google, we store your name and email to personalize your bookmarks and saved stations.</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">2. How We Use Your Information</h2>
          <p>Your data is used solely to power features like saved stations, recent searches, and personalized recommendations. We never sell your data to third parties.</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">3. Data Security</h2>
          <p>All data is transmitted over HTTPS and stored securely. Session data is encrypted and managed using industry-standard authentication protocols.</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">4. Contact</h2>
          <p>For privacy-related inquiries, please reach out to privacy@stationsense.in.</p>
        </div>
      </div>
    </div>
  );
}
