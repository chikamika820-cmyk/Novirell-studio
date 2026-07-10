import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group">
      <div
        className="relative flex aspect-[4/3] items-end overflow-hidden rounded-lg border border-line p-6"
        style={{
          background: `linear-gradient(135deg, ${project.cover.from} 0%, ${project.cover.to} 78%)`,
        }}
      >
        <span
          aria-hidden
          className="font-display absolute -right-6 -top-10 text-[11rem] leading-none text-ivory/[0.06] transition-transform duration-700 ease-out group-hover:-translate-y-2 md:text-[13rem]"
        >
          {project.cover.glyph}
        </span>
        <div className="relative flex w-full items-end justify-between">
          <h3 className="font-display text-3xl tracking-tight text-ivory">
            {project.name}
          </h3>
          <span className="text-sm text-muted">{project.year}</span>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">
        {project.sector} · {project.services.join(", ")}
      </p>
      <p className="mt-2 max-w-prose text-ivory/80">{project.summary}</p>
    </article>
  );
}
