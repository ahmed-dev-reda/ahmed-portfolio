"use client";

import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { faq } from "./content";
import { Reveal } from "./reveal";
import { RichText } from "./rich-text";

const PANEL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FaqItemData = (typeof faq.items)[number];

function FaqItem({ item, index }: { item: FaqItemData; index: number }) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const reduceMotion = useReducedMotion();

  const questionId = `faq-question-${index}`;
  const answerId = `faq-answer-${index}`;

  const panelTransition = reduceMotion
    ? { duration: 0 }
    : {
        height: { duration: 0.34, ease: PANEL_EASE },
        opacity: { duration: 0.24, ease: PANEL_EASE },
      };

  return (
    <Reveal
      as="div"
      delay={0.24 + index * 0.07}
      y={14}
      className="py-lg"
    >
      <button
        type="button"
        id={questionId}
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full cursor-pointer items-center justify-between gap-md rounded-sm text-start font-title text-title-md text-light-on-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
      >
        <Reveal as="span" delay={0.04} y={8} className="inline-block">
          {item.question}
        </Reveal>
        <Reveal
          as="span"
          delay={0.08}
          y={4}
          scale={0.8}
          className="inline-flex shrink-0"
        >
          <ChevronDown
            size={20}
            aria-hidden="true"
            className={clsx(
              "shrink-0 text-light-on-surface-variant transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              isOpen && "rotate-180",
            )}
          />
        </Reveal>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            id={answerId}
            role="region"
            aria-labelledby={questionId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={panelTransition}
            className="overflow-hidden"
          >
            <div className="pt-md">
              <p className="font-body text-body-md text-light-on-surface-variant">
                <RichText chunks={item.answer} />
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

export function Faq() {
  return (
    <section
      id="faq"
      className="border-y border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-2xl px-lg py-section-lg lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal
            as="h2"
            delay={0.05}
            y={24}
            className="mt-xs font-headline text-headline-lg text-light-on-surface sm:text-nowrap"
          >
            {faq.title}
          </Reveal>
          <Reveal
            as="p"
            delay={0.12}
            y={18}
            className="mt-sm font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            {faq.description}
          </Reveal>
        </div>

        <Reveal
          as="div"
          delay={0.18}
          y={24}
          className="divide-y divide-light-outline-variant rounded-xl border-y border-light-outline-variant bg-light-surface px-lg"
        >
          {faq.items.map((item, index) => (
            <FaqItem key={item.question} item={item} index={index} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
