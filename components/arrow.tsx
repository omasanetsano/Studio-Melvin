// Drawn arrows instead of arrow characters, which some phones render as blue emoji.
const paths = {
  "up-right": "M3 9L9 3M4 3h5v5",
  left: "M10 6H2.5M5.5 3L2.5 6l3 3",
  right: "M2 6h7.5M6.5 3l3 3-3 3",
} as const;

export function Arrow({ dir = "up-right", size = "0.62em" }: { dir?: keyof typeof paths; size?: string }) {
  return (
    <svg className="arrow" viewBox="0 0 12 12" width={size} height={size} aria-hidden focusable="false">
      <path d={paths[dir]} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" />
    </svg>
  );
}
