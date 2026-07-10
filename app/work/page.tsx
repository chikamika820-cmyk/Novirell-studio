import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected brand, web, and product design projects by Novirell Studio.",
};

export default function WorkPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-40 md:pb-32 md:pt-48">
      <Reveal>
        <p className="text-sm uppercase tracking-[0.2em] text-brass">Work</p>
        <h1 className="font-display mt-6 max-w-3xl text-4xl leading-[1.1] tracking-tight text-ivory md:text-6xl">
          Work that earns its keep long after launch
        </h1>
        <p className="mt-6 max-w-xl text-muted">
          A selection of recent engagements across brand, web, and product.
          Client names are shortened out of respect for ongoing work — full
          case studies are available on request.
        </p>
      </Reveal>
      <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 2) * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
