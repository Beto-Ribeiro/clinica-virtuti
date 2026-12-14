"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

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
    "bg-accent text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-soft)] border border-transparent",
  secondary:
    "bg-elevated text-ink border border-line-strong hover:bg-surface hover:border-ink/30",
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
    "surface-transition cursor-pointer select-none",
    fullWidthMobile ? "w-full sm:w-auto" : "",
    variantStyles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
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
      <motion.a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
        className={baseClass}
        {...(anchorRest as Record<string, unknown>)}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={(rest as React.ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
      className={baseClass}
      {...(rest as Record<string, unknown>)}
    >
      {content}
    </motion.button>
  );
}
