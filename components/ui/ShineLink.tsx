"use client";

import type { ReactNode } from "react";
import { useShineSpin } from "@/hooks/useShineSpin";

type ShineLinkProps = {
  children: ReactNode;
  href: string;
  rel?: string;
  target?: "_blank" | "_self";
  variant?: "solid" | "outline" | "text" | "light";
  onClick?: () => void;
};

export function ButtonArrow() {
  return (
    <svg aria-hidden="true" className="button__arrow" fill="none" viewBox="0 0 17 9">
      <path
        clipRule="evenodd"
        d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function ShineLink({
  children,
  href,
  rel,
  target,
  variant = "solid",
  onClick,
}: ShineLinkProps) {
  const { gradientRef, shineHandlers } = useShineSpin();
  const hasShine = variant !== "text";

  return (
    <a
      className={`button button--${variant}`}
      href={href}
      onClick={onClick}
      rel={rel}
      target={target}
      {...(hasShine ? shineHandlers : {})}
    >
      {hasShine ? (
        <span aria-hidden="true" className="button__shine" ref={gradientRef} />
      ) : null}
      <span className="button__content">
        <span>{children}</span>
        {hasShine ? <ButtonArrow /> : null}
      </span>
    </a>
  );
}
