import {
  Box,
  ChartNoAxesCombined,
  Code2,
  Map,
  ShieldCheck,
  Upload,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import { Reveal } from "./reveal";
import {
  SiCss,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReacthookform,
  SiRedux,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiZod,
} from "react-icons/si";

type TechIconComponent = ComponentType<{
  size?: number | string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

/**
 * Tech name → logo. Brand logos come from react-icons (simple-icons), while
 * tools without an official brand mark fall back to a matching lucide glyph.
 */
const techIcons: Record<string, TechIconComponent | LucideIcon> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Redux Toolkit": SiRedux,
  Zustand: Box,
  "Framer Motion": SiFramer,
  Motion: SiFramer,
  "shadcn/ui": SiShadcnui,
  Supabase: SiSupabase,
  Prisma: SiPrisma,
  PostgreSQL: SiPostgresql,
  "REST APIs": Webhook,
  Authentication: ShieldCheck,
  "File Uploads": Upload,
  Zod: SiZod,
  "React Hook Form": SiReacthookform,
  Git: SiGit,
  GitHub: SiGithub,
  "VS Code": Code2,
  Recharts: ChartNoAxesCombined,
  Leaflet: Map,
};
/** Icon for a tech name, or a neutral code glyph when it has no logo. */
export function TechIcon({
  name,
  size = 18,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Icon = techIcons[name] ?? Code2;

  return <Icon size={size} aria-hidden="true" className={className} />;
}

/**
 * Icon-only chip standing in for a technology name. The label stays available
 * as a hover tooltip and to screen readers.
 */
export function TechChip({
  name,
  delay = 0,
}: {
  name: string;
  delay?: number;
}) {
  return (
    <Reveal
      as="span"
      delay={delay}
      y={12}
      scale={0.9}
      className="group relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface"
    >
      <TechIcon name={name} />
      <span
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded bg-light-primary px-sm py-1 font-mono text-label-sm text-light-on-primary opacity-0 shadow-sm transition-opacity duration-150 ease-out group-hover:opacity-100"
      >
        {name}
      </span>
      <span className="sr-only">{name}</span>
    </Reveal>
  );
}
