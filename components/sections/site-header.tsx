"use client";

import { ArrowLeft, Mail, Menu, X } from "lucide-react";
import Image from "next/image";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { about, footer, navCta, navLinks, site } from "./content";
import { Reveal } from "./reveal";
import { ThemeToggle } from "./theme-toggle";

const CLOSE_DURATION_MS = 980;

/**
 * A fixed, centered header: the menu button sits on the left and the name on
 * the right. The header stays visible above the full-screen menu, so the same
 * button toggles open/closed in place and the name card never disappears.
 */
export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const openMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    setIsRendered(true);
    // Double rAF lets the browser paint the initial hidden state before transitioning in.
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setIsOpen(true);
        rafRef.current = null;
      });
    });
  };

  const closeMenu = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsOpen(false);

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = window.setTimeout(() => {
      setIsRendered(false);
      closeTimerRef.current = null;
    }, CLOSE_DURATION_MS);
  };

  /**
   * Close the menu without its slide-out animation. Used by the theme toggle
   * so the new-theme snapshot is captured with the menu already gone.
   */
  const closeMenuImmediately = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsOpen(false);
    setIsRendered(false);
    toggleButtonRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    toggleButtonRef.current?.focus({ preventScroll: true });

    // The menu covers the page, so take everything behind it out of the
    // pointer, keyboard and accessibility tree while it is open.
    const background = [
      document.querySelector<HTMLElement>("main"),
      document.querySelector<HTMLElement>("footer"),
    ].filter((element): element is HTMLElement => element !== null);
    background.forEach((element) => element.setAttribute("inert", ""));

    const handleKeyDown = (event: KeyboardEvent) => {
      const closeAndRestoreFocus = () => {
        closeMenu();
        toggleButtonRef.current?.focus({ preventScroll: true });
      };

      if (event.key === "Escape") {
        closeAndRestoreFocus();
        return;
      }

      if (event.key !== "Tab") return;

      // The toggle lives in the persistent header, outside the dialog itself,
      // so the trap has to span both elements.
      const focusable = [
        ...Array.from(
          headerRef.current?.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])",
          ) ?? [],
        ),
        ...Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])",
          ) ?? [],
        ),
      ];
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      background.forEach((element) => element.removeAttribute("inert"));
    };
  }, [isOpen]);

  const goToSection = (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href) return;

    event.preventDefault();
    if (isOpen) {
      closeMenu();
    }
    toggleButtonRef.current?.focus({ preventScroll: true });

    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ block: "start" });
      window.history.replaceState(null, "", href);
    }, 0);
  };

  const totalItems = navLinks.length + 1;

  return (
    <>
      <header
        ref={headerRef}
        className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex justify-center px-4 sm:top-6"
      >
        <div className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-md">
          <Reveal className="flex shrink-0" delay={0.08} y={-14} scale={0.97}>
            <a
              href="#contact"
              onClick={goToSection}
              className="group inline-flex items-center gap-sm rounded-full border border-light-outline-variant bg-light-surface py-1 pe-3 ps-1 text-light-on-surface shadow-sm transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <Reveal
                as="span"
                delay={0.16}
                y={0}
                scale={0.8}
                className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-light-surface-container"
              >
                <Image
                  src={about.photo.src}
                  alt=""
                  width={36}
                  height={36}
                  className="h-full w-full object-cover"
                />
              </Reveal>

              <span className="flex flex-col text-start leading-none">
                <Reveal
                  as="span"
                  delay={0.22}
                  y={6}
                  className="font-title text-title-md leading-tight"
                >
                  {site.nameAr}
                </Reveal>
                <Reveal
                  as="span"
                  dir="ltr"
                  delay={0.28}
                  y={6}
                  className="mt-0.5 text-label-sm text-light-on-surface-variant max-[359px]:hidden"
                >
                  {site.role}
                </Reveal>
              </span>

              <span
                aria-hidden="true"
                className="flex w-0 items-center justify-center overflow-hidden opacity-0 transition-[width,opacity] duration-300 ease-out group-hover:w-8 group-hover:opacity-100 group-focus-visible:w-8 group-focus-visible:opacity-100"
              >
                <Mail size={18} />
              </span>
            </a>
          </Reveal>

          <Reveal className="flex shrink-0" delay={0.16} y={-14} scale={0.97}>
            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => (isOpen ? closeMenu() : openMenu())}
              aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={isOpen}
              aria-controls="main-menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              {isOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </Reveal>
        </div>
      </header>

      {isRendered && (
        <div
          ref={dialogRef}
          id="main-menu"
          role="dialog"
          aria-label="القائمة الرئيسية"
          style={{
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? "translateY(0)" : "translateY(-100%)",
            transitionProperty: "opacity, transform",
            transitionDuration: "340ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: isOpen ? "0ms" : "120ms",
          }}
          className={`fixed inset-0 z-50 flex h-dvh flex-col bg-light-background text-light-on-surface ${
            isOpen ? "" : "pointer-events-none"
          }`}
        >
          <nav
            aria-label="التنقل الرئيسي"
            className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-xl overflow-y-auto px-lg pb-lg pt-24"
          >
            <ul className="flex flex-col">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  style={{
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? "translateY(0)" : "translateY(-20px)",
                    transitionProperty: "opacity, transform",
                    transitionDuration: "260ms",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: isOpen
                      ? `${100 + index * 55}ms`
                      : `${(totalItems - 1 - index) * 35}ms`,
                  }}
                >
                  <a
                    href={link.href}
                    onClick={goToSection}
                    className="group flex items-baseline justify-between gap-md border-b border-light-outline-variant py-md transition-colors duration-150 ease-out hover:text-light-on-surface-variant sm:py-lg"
                  >
                    <Reveal
                      as="span"
                      delay={0.14 + index * 0.055}
                      y={16}
                      className="inline-block font-headline text-headline-lg-mobile text-light-on-surface transition-colors duration-150 ease-out group-hover:text-light-on-surface-variant sm:text-headline-lg"
                    >
                      {link.label}
                    </Reveal>
                    <Reveal
                      as="span"
                      dir="ltr"
                      delay={0.18 + index * 0.055}
                      y={12}
                      className="inline-block font-mono text-label-sm text-light-on-surface-variant"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Reveal>
                  </a>
                </li>
              ))}
            </ul>

            <div
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(-20px)",
                transitionProperty: "opacity, transform",
                transitionDuration: "260ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: isOpen
                  ? `${100 + navLinks.length * 55}ms`
                  : "0ms",
              }}
            >
              <Reveal
                as="a"
                href={navCta.href}
                onClick={goToSection}
                delay={0.34}
                y={14}
                className="inline-flex items-center justify-center gap-sm rounded-full bg-light-primary px-xl py-3 font-label text-label-lg text-light-on-primary transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>{navCta.label}</span>
                <ArrowLeft size={16} aria-hidden="true" />
              </Reveal>
            </div>
          </nav>

          <div
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "320ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: isOpen
                ? `${100 + totalItems * 55}ms`
                : "0ms",
            }}
            className="mx-auto w-full max-w-6xl shrink-0 px-lg pb-lg sm:pb-xl"
          >
            <div className="flex items-center justify-between gap-md border-t border-light-outline-variant pt-lg">
              <ThemeToggle onToggle={closeMenuImmediately} />

              <div className="flex items-center gap-sm">
                <a
                  href={`mailto:${site.email}`}
                  aria-label="البريد الإلكتروني"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <Mail size={18} aria-hidden="true" />
                </a>
                <a
                  href={footer.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <FaGithub size={18} aria-hidden="true" />
                </a>
                <a
                  href={footer.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <FaLinkedin size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
