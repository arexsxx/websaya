import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import FadeIn from "../ui/FadeIn";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      className="py-16 sm:py-20 lg:py-32 relative z-20 bg-zinc-950"
    >
      <div className="page-container">
        <SectionTitle
          subtitle="Masalah, proses, dan solusi"
          title="Studi kasus"
          description="Berikut beberapa proyek pilihan yang menunjukkan cara saya berpikir, merancang, dan berkolaborasi."
        />

        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-6 md:gap-8 xl:gap-16 items-stretch">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="relative z-10 min-w-0 w-full h-full"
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
    </section>
  );
}
