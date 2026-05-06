export default function TermsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight mb-8 text-zinc-900 dark:text-white">Terms of Service</h1>
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 space-y-6 text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <p>Last updated: May 2026</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">1. Acceptance of Terms</h2>
          <p>By using StationSense, you agree to these Terms of Service. StationSense is an informational platform and does not process bookings or financial transactions directly.</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">2. Service Description</h2>
          <p>StationSense provides railway station intelligence, live train status, accessibility guidance, and nearby amenity information. Data is sourced from public APIs and may not reflect real-time conditions at all times.</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">3. Limitation of Liability</h2>
          <p>StationSense is provided &quot;as is&quot; without warranties. We are not liable for any decisions made based on data displayed on this platform. Always verify critical travel information with official Indian Railways sources.</p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">4. Contact</h2>
          <p>For questions about these terms, contact legal@stationsense.in.</p>
        </div>
      </div>
    </div>
  );
}
