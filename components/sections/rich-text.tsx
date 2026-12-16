import type { Chunk } from "./content";

/**
 * Renders copy from `content.ts`, wrapping Latin tech names in an LTR mono span
 * so they stay readable inside Arabic sentences.
 */
export function RichText({ chunks }: { chunks: readonly Chunk[] }) {
  return (
    <>
      {chunks.map((chunk, index) =>
        typeof chunk === "string" ? (
          <span key={index}>{chunk}</span>
        ) : (
          <span key={index} dir="ltr" className="font-mono">
            {chunk.mono}
          </span>
        ),
      )}
    </>
  );
}
