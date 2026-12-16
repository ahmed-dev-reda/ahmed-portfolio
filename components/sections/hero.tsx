import { ArrowLeft } from "lucide-react";

import { hero } from "./content";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-[90vh] max-sm:min-h-screen flex items-center justify-center relative overflow-hidden border-b border-light-outline-variant"
    >
      <div className="flex flex-col items-center text-center">
        <Reveal
          as="h1"
          delay={0.05}
          y={24}
          className="font-display text-display-lg-mobile text-light-on-surface text-balance md:text-display-lg"
        >
          السلام عليكم , أنا {hero.title} 👋
        </Reveal>

        <Reveal
          as="p"
          delay={0.16}
          y={20}
          className="mt-lg max-w-prose font-body text-body-lg text-light-on-surface-variant text-pretty px-2"
        >
          {hero.description}
        </Reveal>

        <div className="mt-xl flex flex-wrap items-center gap-md">
          <Reveal
            as="a"
            href="#projects"
            delay={0.28}
            y={18}
            scale={0.97}
            className="inline-flex items-center justify-center gap-sm rounded-full bg-light-primary px-xl py-3 font-label text-label-lg text-light-on-primary transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>{hero.primaryCta}</span>
            <ArrowLeft size={16} aria-hidden="true" />
          </Reveal>

          <Reveal
            as="a"
            href="#contact"
            delay={0.36}
            y={18}
            scale={0.97}
            className="inline-flex items-center justify-center gap-sm rounded-full border border-light-outline-variant bg-light-surface px-xl py-3 font-label text-label-lg text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {hero.secondaryCta}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
