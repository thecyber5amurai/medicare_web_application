import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkButtonProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  "aria-disabled"?: boolean;
};

type ButtonProps = ActionButtonProps | LinkButtonProps;

const baseStyles =
  "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-sky-700 text-white hover:bg-sky-800 focus-visible:ring-sky-600",
  secondary:
    "border border-blue-200 bg-blue-50 text-sky-700 hover:bg-blue-100 focus-visible:ring-sky-600",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

function buildButtonStyles(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = ""
) {
  return [baseStyles, variants[variant], sizes[size], className]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      variant,
      size,
      className,
      children,
      href,
      target,
      rel,
      "aria-disabled": ariaDisabled,
    } = props;

    const styles = buildButtonStyles(variant, size, className);

    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className={`${styles} ${ariaDisabled ? "pointer-events-none opacity-50" : ""}`}
        aria-disabled={ariaDisabled}
      >
        {children}
      </Link>
    );
  }

  const {
    variant,
    size,
    className,
    children,
    disabled = false,
    type = "button",
    ...buttonProps
  } = props;

  const styles = buildButtonStyles(variant, size, className);

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${styles} disabled:cursor-not-allowed disabled:opacity-50`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}