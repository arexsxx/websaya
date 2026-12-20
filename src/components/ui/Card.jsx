import { Link } from 'react-router-dom';
import { projectImageSizes } from '../../utils/images';
import useCardTilt from '../../hooks/useCardTilt';

export default function Card({ title, year, category, projectType, description, image, imageSrcSet, link }) {
  const tilt = useCardTilt();
  return (
    <Link 
      {...tilt}
      to={link}
      aria-label={`Lihat studi kasus ${title}`}
      className="group relative flex h-full min-w-0 w-full flex-col overflow-hidden bg-zinc-900/50 ring-1 ring-inset ring-zinc-800/80 lg:ring-0 lg:min-h-104 lg:aspect-3/4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 active:ring-2 active:ring-blue-400 motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] data-[tilting=true]:duration-500 [@media(hover:hover)_and_(pointer:fine)]:motion-safe:data-[tilting=true]:transform-[perspective(1000px)_rotateX(var(--card-rotate-x))_rotateY(var(--card-rotate-y))]"
    >
      <div className="relative w-full aspect-16/10 shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:h-full lg:aspect-auto">
         <img src={image} srcSet={imageSrcSet} sizes={imageSrcSet ? projectImageSizes : undefined} alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
         <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white opacity-0 group-focus-visible:opacity-[0.06] [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-[0.06] motion-safe:transition-opacity motion-safe:duration-500" />
      </div>

      {/* Separate the preview and summary on smaller screens to show the work clearly. */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block absolute inset-0 bg-zinc-950 opacity-80 group-focus-visible:opacity-65 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-65 motion-safe:transition-opacity motion-safe:duration-500"></div>

      {/* TYPOGRAPHY CONTENT */}
      <div className="relative p-5 sm:p-6 lg:p-8 xl:p-10 z-10 flex flex-1 min-w-0 flex-col w-full">
        
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-xs font-medium text-zinc-300 mb-4 lg:mb-6">
          <span>{category}</span>
          <span>{year}</span>
        </div>

        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white group-hover:text-blue-300 group-focus-visible:text-blue-300 leading-tight tracking-tight wrap-anywhere motion-safe:transition-colors motion-safe:duration-200">
          {title}
        </h3>

        <p className="mt-2 lg:mt-3 text-xs text-zinc-400 lg:text-zinc-300">{projectType}</p>
        <p className="mt-4 lg:mt-5 max-w-sm text-sm lg:text-base text-zinc-300 lg:text-zinc-200 leading-relaxed">{description}</p>

        <div className="mt-auto pt-6 lg:pt-8">
          <div className="flex items-center gap-3 text-white group-hover:text-blue-300 group-focus-visible:text-blue-300 font-semibold text-sm">
            <span>Lihat studi kasus</span>
            <span aria-hidden="true" className="text-xl motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:transition-transform">→</span>
          </div>
        </div>
        
      </div>
    </Link>
  );
}
