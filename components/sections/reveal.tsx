"use client";

import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type RevealTag =
  | "div"
  | "span"
  | "p"
  | "a"
  | "button"
  | "h1"
  | "h2"
  | "h3"
  | "li"
  | "figure"
  | "article"
  | "nav";

type RevealAnimationProps = {
  children?: ReactNode;
  className?: string;
  /** Seconds to wait before the animation starts. */
  delay?: number;
  /** Vertical travel distance in px (negative = enters from above). */
  y?: number;
  /** Starting scale, e.g. 0.97 for a soft pop. */
  scale?: number;
};

type RevealProps<T extends RevealTag> = RevealAnimationProps & {
  /** Render as this element instead of a wrapper `<div>` (keeps the DOM/layout intact). */
  as?: T;
} & Omit<
    HTMLMotionProps<T>,
    | keyof RevealAnimationProps
    | "as"
    | "initial"
    | "animate"
    | "whileInView"
    | "viewport"
    | "transition"
  >;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DURATION = 0.7;
const VIEWPORT_AMOUNT = 0.3;

/**
 * Fades and slides its children into place the first time they enter the
 * viewport. `MotionConfig reducedMotion="user"` respects the OS setting for
 * reduced motion (opacity still animates, transforms do not).
 *
 * Pass `as` to animate the element itself instead of adding a wrapper box,
 * which keeps flex/grid layouts and semantic tags untouched.
 */
export function Reveal<T extends RevealTag = "div">({
  as,
  children,
  className,
  delay = 0,
  y = 24,
  scale = 1,
  ...rest
}: RevealProps<T>) {
  const tag: RevealTag = as ?? "div";
  const MotionTag = motion[tag] as unknown as typeof motion.div;

  return (
    <MotionConfig reducedMotion="user">
      <MotionTag
        {...(rest as unknown as HTMLMotionProps<"div">)}
        className={className}
        initial={{ opacity: 0, x: 0, y, scale }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: true, amount: VIEWPORT_AMOUNT }}
        transition={{ duration: DURATION, delay, ease: EASE }}
      >
        {children}
      </MotionTag>
    </MotionConfig>
  );
}
