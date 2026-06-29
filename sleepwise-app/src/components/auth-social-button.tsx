"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

interface AuthSocialButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
}

export default function AuthSocialButton({
  icon,
  label,
  ...props
}: AuthSocialButtonProps) {
  return (
    <button
      type="button"
      className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-border-default bg-bg-surface px-6 text-sm font-medium leading-none text-text-primary transition-colors duration-150 ease-out hover:bg-bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    >
      <span className="flex-shrink-0">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
