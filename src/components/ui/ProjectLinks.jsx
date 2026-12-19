const destinations = [
  { key: "website", label: "Buka website" },
  { key: "figma", label: "Lihat prototype Figma" },
  { key: "github", label: "Lihat kode di GitHub" },
];

function getExternalUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export default function ProjectLinks({ links }) {
  const availableLinks = destinations.flatMap(({ key, label }) => {
    const href = getExternalUrl(links?.[key]);
    return href ? [{ key, label, href }] : [];
  });

  if (!availableLinks.length) return null;

  return (
    <div className="mt-8">
      <div
        className="flex flex-wrap gap-3"
        role="group"
        aria-label="Tautan proyek"
      >
        {availableLinks.map(({ key, label, href }) => (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-3 border border-zinc-700 px-5 py-3 text-sm font-semibold text-zinc-200 hover:bg-white hover:text-zinc-950 active:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 cursor-pointer motion-safe:transition-colors"
          >
            {label}
            <span aria-hidden="true">↗</span>
            
            <span className="sr-only"> (dibuka di tab baru)</span>
          </a>
        ))}
      </div>
    </div>
  );
}
