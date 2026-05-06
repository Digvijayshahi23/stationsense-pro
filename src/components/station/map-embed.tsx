export function MapEmbed({ lat, lng, className = '' }: { lat: number; lng: number; className?: string }) {
  // If coordinates are invalid, fallback to center of India or hide
  if (!lat || !lng) return null;

  const mapUrl = `https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`;

  return (
    <div className={`overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm ${className}`}>
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Station Location Map"
      ></iframe>
    </div>
  );
}
