import Button from "./Button";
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
          <Button
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            {label}
            <span aria-hidden="true">↗</span>
            
            <span className="sr-only"> (dibuka di tab baru)</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
