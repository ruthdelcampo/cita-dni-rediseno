import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Icon = {
  Check: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M4 12.5L9 17.5L20 6.5" /></svg>
  ),
  Chevron: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M9 6L15 12L9 18" /></svg>
  ),
  Search: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21L16.5 16.5" /></svg>
  ),
  Pin: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M12 22S5 14 5 9a7 7 0 0114 0c0 5-7 13-7 13z" /><circle cx="12" cy="9" r="2.5" /></svg>
  ),
  Clock: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7V12L15.5 14" /></svg>
  ),
  User: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21C4 16.5817 7.58172 13 12 13C16.4183 13 20 16.5817 20 21" /></svg>
  ),
  Doc: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M6 3H14L19 8V21H6V3Z" /><path d="M14 3V8H19" /></svg>
  ),
  Bell: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M6 9C6 5.68629 8.68629 3 12 3C15.3137 3 18 5.68629 18 9V14L20 17H4L6 14V9Z" /><path d="M10 21H14" /></svg>
  ),
  Arrow: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M5 12H19M13 6L19 12L13 18" /></svg>
  ),
  Back: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M19 12H5M11 6L5 12L11 18" /></svg>
  ),
  Lock: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><rect x="4.5" y="11" width="15" height="10" rx="1.5" /><path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" /></svg>
  ),
  Info: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11V17M12 7.5V8" /></svg>
  ),
  Cal: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><rect x="3.5" y="5.5" width="17" height="15" rx="1.5" /><path d="M3.5 10H20.5M8 3V7M16 3V7" /></svg>
  ),
  Print: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M7 9V3H17V9M7 18H5C3.89543 18 3 17.1046 3 16V11C3 9.89543 3.89543 9 5 9H19C20.1046 9 21 9.89543 21 11V16C21 17.1046 20.1046 18 19 18H17M7 14H17V21H7V14Z" /></svg>
  ),
  Mail: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7L12 13L21 7" /></svg>
  ),
  Globe: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12H21M12 3C14.5 6 14.5 18 12 21C9.5 18 9.5 6 12 3Z" /></svg>
  ),
};
