import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="text-sm uppercase tracking-[0.2em] text-brass">{eyebrow}</p>
      <h2 className="font-display mt-4 max-w-2xl text-3xl tracking-tight text-ivory md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 max-w-xl text-muted">{description}</p>}
    </Reveal>
  );
}
