/**
 * A visible key for a figure's colours and marks: one swatch per meaning.
 * A swatch is a solid fill, a hatch (waiting, stalled), or a line (a
 * series, dashed or not). Every figure that uses colour to mean something
 * shows one of these, so a reader never has to guess (the colours alone
 * are only described in the SVG's aria-label otherwise). Server or client.
 */
export type KeyItem = {
  label: string;
  colour: string;
  /** "fill" (default): a solid block; "hatch": diagonal stripes; "line". */
  mark?: "fill" | "hatch" | "line" | "dashed";
  /** Draw a dark outline round the swatch (yellow fails contrast alone). */
  outline?: boolean;
  /** Fill opacity, for keys that use strength (faint: partial). */
  opacity?: number;
};

function Swatch({ item, i }: { item: KeyItem; i: number }): JSX.Element {
  const mark = item.mark ?? "fill";
  if (mark === "line" || mark === "dashed")
    return (
      <svg aria-hidden width="18" height="10" className="shrink-0">
        <line
          x1="1"
          x2="17"
          y1="5"
          y2="5"
          stroke={item.colour}
          strokeWidth="2.5"
          strokeDasharray={mark === "dashed" ? "4 3" : undefined}
        />
      </svg>
    );
  const id = `ck-hatch-${i}-${item.colour.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg aria-hidden width="14" height="10" className="shrink-0">
      {mark === "hatch" && (
        <defs>
          <pattern
            id={id}
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="4"
              stroke={item.colour}
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
      )}
      <rect
        x="0.5"
        y="0.5"
        width="13"
        height="9"
        fill={mark === "hatch" ? `url(#${id})` : item.colour}
        fillOpacity={item.opacity ?? 1}
        stroke={item.outline || mark === "hatch" ? "#525252" : "none"}
        strokeWidth="1"
      />
    </svg>
  );
}

export function ColourKey({
  items,
  className = "",
}: {
  items: KeyItem[];
  className?: string;
}): JSX.Element {
  return (
    <ul
      data-testid="colour-key"
      aria-label="Key"
      className={`mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-700 dark:text-neutral-300 ${className}`}
    >
      {items.map((it, i) => (
        <li key={it.label} className="flex items-center gap-1.5">
          <Swatch item={it} i={i} />
          {it.label}
        </li>
      ))}
    </ul>
  );
}
