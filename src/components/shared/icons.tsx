import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const InstagramIcon = ({ className }: { className?: string }) => (
  <svg {...base} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
);
export const FacebookIcon = ({ className }: { className?: string }) => (
  <svg {...base} className={className}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v4H9v8h4v-8h2.6l.6-4H13V7a1 1 0 0 1 1-1h1z" /></svg>
);
export const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg {...base} className={className}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3z" /></svg>
);
