import clsx from "clsx";
import Image from "next/image";

import { projects } from "./content";
import { Reveal } from "./reveal";
import { TechChip } from "./tech-icon";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-y border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="mx-auto max-w-6xl px-lg py-section-lg">
        <div className="mb-2xl">
          <Reveal
            as="h2"
            delay={0.05}
            y={24}
            className="mt-xs font-headline text-headline-lg text-light-on-surface"
          >
            {projects.title}
          </Reveal>
        </div>

        <div className="grid items-stretch gap-xl lg:grid-cols-2">
          {projects.items.map((project, index) => (
            <Reveal
              as="article"
              key={project.id}
              delay={0.12 + index * 0.12}
              y={28}
              scale={0.985}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface"
            >
              <Reveal
                as="div"
                delay={0.2 + index * 0.12}
                y={0}
                scale={0.96}
                className="relative h-64 overflow-hidden border-b border-light-outline-variant bg-light-surface-container"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </Reveal>

              <div className="flex flex-1 flex-col justify-between gap-lg p-lg">
                <div className="flex flex-col gap-md">
                  <div className="flex flex-wrap items-center justify-between gap-sm">
                    <Reveal
                      as="h3"
                      dir="ltr"
                      delay={0.28 + index * 0.12}
                      y={14}
                      className="font-headline text-headline-md text-light-on-surface"
                    >
                      {project.title}
                    </Reveal>
                    <Reveal
                      as="span"
                      dir="ltr"
                      delay={0.34 + index * 0.12}
                      y={14}
                      scale={0.9}
                      className="rounded-full bg-light-secondary-container px-md py-1 font-mono text-label-sm text-light-on-secondary-container"
                    >
                      {project.tag}
                    </Reveal>
                  </div>

                  <Reveal
                    as="p"
                    delay={0.4 + index * 0.12}
                    y={16}
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  >
                    {project.description}
                  </Reveal>

                  <Reveal as="div" delay={0.46 + index * 0.12} y={16}>
                    <Reveal
                      as="span"
                      delay={0.5 + index * 0.12}
                      y={8}
                      className="inline-block font-label text-label-sm text-light-on-surface"
                    >
                      {project.featuresTitle}
                    </Reveal>
                    <ul
                      className={clsx(
                        "mt-sm gap-x-md gap-y-xs font-body text-body-sm text-light-on-surface-variant",
                        project.columns === 2
                          ? "grid sm:grid-cols-2"
                          : "flex flex-col",
                      )}
                    >
                      {project.features.map((feature, featureIndex) => (
                        <Reveal
                          as="li"
                          key={feature}
                          delay={0.56 + index * 0.12 + featureIndex * 0.035}
                          y={10}
                        >
                          • {feature}
                        </Reveal>
                      ))}
                    </ul>
                  </Reveal>
                </div>

                <Reveal
                  as="div"
                  delay={0.58 + index * 0.12}
                  y={14}
                  className="flex flex-wrap gap-xs border-t border-light-outline-variant pt-md"
                >
                  {project.tech.map((item, techIndex) => (
                    <TechChip key={item} name={item} delay={0.03 * techIndex} />
                  ))}
                </Reveal>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
