import Card from "../ui/Card";
import FadeIn from "../ui/FadeIn";
import { projects } from "../../data/projects";
import useProjectPreview from "../../hooks/useProjectPreview";
import ProjectPreview from "../ui/ProjectPreview";

export default function Projects() {
  const preview = useProjectPreview();
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      tabIndex={-1}
      className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-32 relative z-20 bg-zinc-950"
    >
      <div className="page-container">
        <header className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <h2 id="projects-heading" className="text-sm sm:text-base font-medium text-zinc-300">Proyek pilihan</h2>
          <p className="text-xs sm:text-sm text-zinc-400 tabular-nums">{projects.length} studi kasus</p>
        </header>

        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-6 md:gap-8 xl:gap-16 items-stretch">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="relative z-10 min-w-0 w-full h-full"
              onPointerEnter={(event) => preview.show(event, project)}
              onPointerMove={(event) => preview.show(event, project)}
              onPointerLeave={preview.hide}
              onPointerDown={preview.hide}
              onFocusCapture={preview.hide}
            >
              <FadeIn delay={0.1 + index * 0.1} direction="up" className="h-full">
                <Card
                  title={project.title}
                  year={project.year}
                  category={project.category}
                  projectType={project.projectType}
                  description={project.description}
                  image={project.image}
                  link={project.link}
                />
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
      <ProjectPreview project={preview.project} x={preview.x} y={preview.y} />
    </section>
  );
}
