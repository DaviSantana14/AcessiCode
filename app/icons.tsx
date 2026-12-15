import type { ReactNode } from "react";

const symbols = {
  code: <path d="m7.5 7-5 5 5 5m9-10 5 5-5 5m-3-13-3 16" />,
  arrow: <path d="M4.5 12h14m-5-5 5 5-5 5" />,
  back: <path d="M19.5 12h-14m5 5-5-5 5-5" />,
  external: <path d="M13 5h6v6m0-6-9 9m6 0v5H5V8h5" />,
  contrast: <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" /></>,
  aria: <><path d="M4 14v-3a8 8 0 0 1 16 0v3" /><rect x="4" y="11" width="4" height="7" rx="1" /><rect x="16" y="11" width="4" height="7" rx="1" /></>,
  focus: <><path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3" /><circle cx="12" cy="12" r="3" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  bookmark: <path d="M6.5 4h11v16L12 16.5 6.5 20Z" />,
  layout: <><rect x="3" y="4.5" width="18" height="15" rx="2" /><path d="M3 9h18M8 9v10.5" /></>,
  play: <path d="m8 5 12 7-12 7Z" fill="currentColor" stroke="none" />,
  check: <path d="m5 12 4 4 10-10" />,
  alert: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5m0 4h.01" /></>,
  reset: <path d="M4 11a8 8 0 1 1 2 6m-2-6V5m0 6h6" />,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof symbols;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {symbols[name]}
    </svg>
  );
}
