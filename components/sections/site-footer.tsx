import { ArrowUp } from "lucide-react";

import { footer, site } from "./content";
import { Reveal } from "./reveal";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { ThemeToggle } from "./theme-toggle";

export function SiteFooter() {
  const socialLinks = [
    { icon: FaGithub, href: footer.githubUrl, label: "GitHub" },
    { icon: FaLinkedin, href: footer.linkedinUrl, label: "LinkedIn" },
  ].filter((social) => social.href);

  return (
    <footer className="px-lg py-xl">
      <Reveal
        as="div"
        delay={0.05}
        y={28}
        className="mx-auto max-w-6xl rounded-3xl border border-light-outline-variant/60 bg-light-surface p-xl shadow-sm"
      >
        {/* Top section: vertical links + right-aligned social/email pills */}
        <div className="flex flex-col justify-between gap-xl sm:flex-row">
          <Reveal
            as="nav"
            delay={0.12}
            y={18}
            aria-label="Footer navigation"
            className="flex flex-col items-start gap-xs"
          >
            {footer.links.map((link, index) => (
              <Reveal
                as="a"
                key={link.href}
                href={link.href}
                delay={0.16 + index * 0.05}
                y={12}
                className="font-title text-title-lg text-light-on-surface transition-colors hover:text-light-on-surface-variant"
              >
                {link.label}
              </Reveal>
            ))}
          </Reveal>

          <Reveal
            as="div"
            delay={0.16}
            y={18}
            className="flex flex-col items-start justify-end gap-lg sm:items-end"
          >
            <div className="flex flex-wrap items-center gap-xs">
              {socialLinks.map(({ icon: Icon, href, label }, index) => (
                <Reveal
                  as="a"
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  delay={0.22 + index * 0.06}
                  y={10}
                  scale={0.85}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-light-on-surface/5 text-light-on-surface transition-[color,background-color,translate] duration-150 ease-out hover:bg-black hover:text-white hover:-translate-y-1"
                >
                  <Icon size={18} aria-hidden="true" />
                </Reveal>
              ))}

              {site.email && (
                <Reveal
                  as="a"
                  href={`mailto:${site.email}`}
                  dir="ltr"
                  delay={0.22 + socialLinks.length * 0.06}
                  y={10}
                  scale={0.95}
                  className="inline-flex h-10 items-center rounded-full bg-light-on-surface/5 px-lg font-label text-label-lg text-light-on-surface transition-colors hover:bg-black hover:text-white"
                >
                  {site.email}
                </Reveal>
              )}
            </div>
          </Reveal>
        </div>

        {/* Bottom bar: copyright + back to top */}
        <Reveal
          as="div"
          delay={0.3}
          y={18}
          className="mt-xl flex flex-wrap items-center justify-between gap-md border-t border-light-outline-variant pt-lg"
        >
          <Reveal
            as="p"
            delay={0.36}
            y={10}
            className="font-body text-body-sm text-light-on-surface-variant"
          >
            {footer.copyright ??
              `© ${new Date().getFullYear()} ${site.nameAr}.`}
          </Reveal>

          <Reveal className="flex gap-2">
            <ThemeToggle />
            <Reveal
              as="a"
              href="#hero"
              delay={0.42}
              y={10}
              scale={0.95}
              className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface transition-colors hover:text-light-on-surface-variant"
            >
              <span>{footer.backToTop}</span>
              <ArrowUp size={16} aria-hidden="true" />
            </Reveal>
          </Reveal>
        </Reveal>
      </Reveal>
    </footer>
  );
}
