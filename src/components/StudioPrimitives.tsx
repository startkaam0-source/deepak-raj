import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface SectionKickerProps {
  label: string;
}

export function SectionKicker({ label }: SectionKickerProps) {
  return (
    <span className="inline-flex items-center gap-2 bg-white border border-borderlight rounded-full px-4 py-1.5 font-serif text-[12px] uppercase tracking-[0.14em] text-ink whitespace-nowrap">
      <span className="text-terracotta text-[11px]" aria-hidden="true">
        ★
      </span>
      <span>{label}</span>
    </span>
  );
}

interface TerracottaButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
}

export function TerracottaButton({
  children,
  onClick,
  href,
  className = '',
  type = 'button',
}: TerracottaButtonProps) {
  const classes = `btn-terracotta inline-flex items-center gap-3 rounded-lg pl-5 pr-2 py-2 text-white text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span className="w-7 h-7 rounded-md bg-white text-terracotta flex items-center justify-center shrink-0">
        <ArrowRight className="w-4 h-4" strokeWidth={2} />
      </span>
    </>
  );

  if (href && !onClick) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
