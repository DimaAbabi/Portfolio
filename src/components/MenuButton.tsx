import type { ReactNode } from 'react';

/**
 * Tactile game-menu tab. Pixel label on a chunky key; `.press` (index.css) pushes it down 2px on :active
 * and collapses the bottom edge shadow so it feels physically pressed. Active = accent border/text + inner glow.
 */
export default function MenuButton({
  children,
  onClick,
  active = false,
  size = 'md',
}: {
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  // sm = filter tabs → clean sans; md/lg = main-menu buttons → pixel font
  const sizes = {
    sm: 'h-10 px-4 font-sans text-sm font-semibold leading-snug',
    md: 'h-11 px-5 font-pixel text-lg leading-none',
    lg: 'h-14 min-w-44 px-8 font-pixel text-xl leading-none sm:text-2xl',
  };
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`press inline-flex items-center justify-center gap-2 rounded-md border uppercase tracking-wider ${
        sizes[size]
      } ${
        active
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-white/15 bg-[#131720] text-snow/75 hover:border-accent/60 hover:text-snow'
      }`}
    >
      {children}
    </button>
  );
}
