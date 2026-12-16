import Image from "next/image";
import Marquee from "react-fast-marquee";

import { about, footer, site, skills } from "./content";
import { Reveal } from "./reveal";
import { RichText } from "./rich-text";
import { TechIcon } from "./tech-icon";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Mail } from "lucide-react";

const tools = skills;

export function About() {
  const { card, photo } = about;
  const socialLinks = [
    { icon: FaGithub, href: footer.githubUrl, label: "GitHub" },
    { icon: FaLinkedin, href: footer.linkedinUrl, label: "LinkedIn" },
    ...footer.socialLinks,
  ];

  return (
    <section
      id="about"
      className="border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="mx-auto max-w-6xl px-lg pt-section-lg pb-2xl">
        <div>
          <Reveal
            as="h2"
            delay={0.05}
            y={24}
            className="mt-sm font-headline text-display-lg-mobile text-light-on-surface text-balance md:text-display-lg"
          >
            {about.title}
          </Reveal>
        </div>

        <div className="mt-2xl grid items-start gap-2xl lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal as="figure" delay={0.1} y={24} className="flex flex-col gap-md">
            <Reveal
              as="div"
              delay={0.16}
              y={20}
              scale={0.97}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />

              <Reveal
                as="div"
                delay={0.36}
                y={10}
                scale={0.95}
                className="absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full p-1"
                aria-label="روابط التواصل"
              >
                {socialLinks.map(({ icon: Icon, href, label }, index) => (
                  <Reveal
                    as="a"
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    delay={0.42 + index * 0.05}
                    y={8}
                    scale={0.85}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-black bg-white transition-[color,background-color,translate] duration-150 ease-out hover:bg-black hover:text-white hover:-translate-y-1"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </Reveal>
                ))}

                <Reveal
                  as="a"
                  href={`mailto:${site.email}`}
                  aria-label="البريد الإلكتروني"
                  delay={0.42 + socialLinks.length * 0.05}
                  y={8}
                  scale={0.85}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-black bg-white transition-[color,background-color,translate] duration-150 ease-out hover:bg-black hover:text-white hover:-translate-y-1"
                >
                  <Mail size={17} aria-hidden="true" />
                </Reveal>
              </Reveal>
            </Reveal>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-lg">
            {about.points.map((point, index) => (
              <Reveal
                as="p"
                key={point.lead}
                delay={0.12 + index * 0.08}
                y={20}
                className="font-body text-body-lg text-light-on-surface-variant text-pretty"
              >
                <strong className="font-title text-light-on-surface">
                  {point.lead}
                </strong>{" "}
                <RichText chunks={point.body} />
              </Reveal>
            ))}

            <Reveal
              as="div"
              delay={0.36}
              y={18}
              className="mt-xs border-s-2 border-upwork-green ps-md"
            >
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {card.goal.label}
              </span>
              <p className="mt-xs font-body text-body-md text-light-on-surface text-pretty">
                <RichText chunks={card.goal.value} />
              </p>
            </Reveal>
            <Reveal
              as="div"
              delay={0.44}
              y={24}
              className="border-t border-light-outline-variant bg-transparent py-lg"
            >
              <div className="mx-auto max-w-6xl px-lg">
                <Reveal
                  as="span"
                  delay={0.5}
                  y={8}
                  className="inline-block font-label text-label-sm text-light-on-surface-variant"
                >
                  {about.toolsLabel}
                </Reveal>
                <span className="sr-only">{tools.join("، ")}</span>
              </div>

              <Reveal
                as="div"
                delay={0.52}
                y={18}
                className="min-h-16 min-w-0"
                aria-hidden="true"
              >
                <Marquee
                  autoFill
                  pauseOnHover
                  speed={55}
                  gradient
                  gradientColor="var(--light-surface-container-low)"
                  gradientWidth={64}
                  style={{
                    direction: "ltr",
                    paddingTop: "2.25rem",
                    marginTop: "-1.25rem",
                  }}
                  className="overflow-hidden"
                >
                  {tools.map((tool, index) => (
                    <Reveal
                      as="span"
                      key={tool}
                      delay={0.02 * index}
                      y={14}
                      scale={0.85}
                      className="group relative me-sm inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-light-outline-variant bg-light-surface-container-low text-light-on-surface"
                    >
                      <TechIcon name={tool} size={22} />
                      <span
                        aria-hidden="true"
                        dir="ltr"
                        className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded bg-light-primary px-sm py-1 font-mono text-label-sm text-light-on-primary opacity-0 shadow-sm transition-opacity duration-150 ease-out group-hover:opacity-100"
                      >
                        {tool}
                      </span>
                    </Reveal>
                  ))}
                </Marquee>
              </Reveal>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
