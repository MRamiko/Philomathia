import type { SVGProps } from "react";
export type IconName =
  | "discover"
  | "search"
  | "library"
  | "ask"
  | "profile"
  | "film"
  | "book"
  | "filter"
  | "heart"
  | "close"
  | "info"
  | "undo"
  | "spark"
  | "download";
const paths: Record<IconName, string> = {
  discover: "M5 3h14M3 6h18M4 9h16v12H4z",
  search: "M21 21l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  library: "M6 3h12v18l-6-4-6 4z",
  ask: "M12 3l3 6 6 3-6 3-3 6-3-6-6-3 6-3z",
  profile: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 8 0 0 1 16 0v2",
  film: "M3 3h18v18H3zM7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4",
  book: "M12 5v16M12 5C8 2 4 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-2-10 1",
  filter: "M4 7h16M4 17h16M8 4v6M16 14v6",
  heart: "M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-4 4 1 9 8 15 7-6 12-11 8-15",
  close: "M6 6l12 12M6 18L18 6",
  info: "M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
  undo: "M9 4L3 10l6 6M3 10h10a7 7 0 0 1 0 14",
  spark: "M12 2l2 7 8 3-8 2-2 8-3-8-7-2 7-3z",
  download: "M12 3v12M7 10l5 5 5-5M4 17v4h16v-4",
};
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function PhiLogo({ size = 28 }: { size?: number }) {
  return (
    <span
      className="phi-logo"
      aria-hidden="true"
      style={{
        fontSize: size,
        lineHeight: 1,
        display: "inline-grid",
        placeItems: "center",
        width: size,
        height: size,
      }}
    >
      φ
    </span>
  );
}
