import React from "react";
import { ArrowUpRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
  fullWidthMobile?: boolean;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "btn-shine bg-accent text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-card)] border border-transparent",
  secondary:
    "bg-elevated text-ink border border-line-strong hover:bg-surface hover:border-ink/35 shadow-[var(--shadow-soft)]",
  ghost:
    "bg-transparent text-ink-secondary hover:text-ink hover:bg-subtle/60 border border-transparent",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    children,
    className = "",
    showArrow = false,
    fullWidthMobile = false,
    ...rest
  } = props;

  const baseClass = [
    "group inline-flex items-center justify-center gap-2 rounded-full",
    "min-h-[48px] px-5 py-3 text-[0.9375rem] font-medium tracking-[-0.01em]",
    "surface-transition active:scale-[0.985] cursor-pointer select-none",
    fullWidthMobile ? "w-full sm:w-auto" : "",
    variantStyles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {showArrow && (
        <ArrowUpRight
          size={17}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as Omit<
      ButtonAsLink,
      keyof BaseProps
    >;
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={baseClass}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={(rest as React.ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      className={baseClass}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
