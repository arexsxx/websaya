import { Link } from "react-router-dom";

export default function ContactInfoCard({ label, title, detail, to }) {
  return (
    <Link
      to={to}
      className="group relative grid h-full min-h-0 min-w-0 content-start gap-1.5 rounded-xl border border-zinc-700/60 bg-zinc-800/60 p-4 hover:border-zinc-500/70 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 min-[761px]:min-h-37 min-[761px]:px-4.5n-[761px]:pt-[18px] min-[761px]:pb-5 motion-safe:transition-colors motion-safe:duration-300"
    >
      <div className="mb-2 pr-5 min-[761px]:mb-3.5">
        <span className="font-mono text-xs leading-relaxed text-zinc-400">{label}</span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="absolute right-4 top-4 text-zinc-500 group-hover:text-blue-400 group-focus-visible:text-blue-400 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </div>
      <h3 className="text-[clamp(17px,1.35vw,20px)] font-medium leading-tight tracking-[-0.015em] text-zinc-100 wrap-anywhere">{title}</h3>
      <p className="text-sm leading-relaxed text-zinc-400">{detail}</p>
    </Link>
  );
}
