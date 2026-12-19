export default function SectionTitle({ title, subtitle, description }) {
  return (
    <div className="mb-8 sm:mb-10 lg:mb-16 xl:mb-24 w-full flex flex-col items-start text-left">

      {subtitle && (
        <p className="text-zinc-400 font-semibold mb-3 lg:mb-5 tracking-[0.18em] lg:tracking-[0.3em] uppercase text-[11px] lg:text-xs">
          {subtitle}
        </p>
      )}

      <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white tracking-tight leading-[1.1] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 lg:mt-6 max-w-2xl text-zinc-400 text-sm sm:text-base lg:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
