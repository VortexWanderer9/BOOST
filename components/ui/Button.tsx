"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type ButtonProps = BaseProps &
  (
    | (Omit<HTMLMotionProps<"button">, "children"> & { href?: undefined })
    | (Omit<HTMLMotionProps<"a">, "children"> & { href: string })
  );

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-boost-green to-boost-lime text-boost-black font-bold shadow-neon hover:shadow-neon-lg",
  secondary: "glass glass-hover text-white font-semibold",
  outline:
    "border-2 border-boost-green/50 text-boost-green font-semibold hover:bg-boost-green/10 hover:border-boost-green",
  ghost: "text-white/80 font-medium hover:text-boost-green hover:bg-white/5",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-8 py-4 text-lg rounded-xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-boost-green focus-visible:ring-offset-2 focus-visible:ring-offset-boost-black disabled:opacity-50 disabled:pointer-events-none",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    const anchorProps = props as Omit<HTMLMotionProps<"a">, "children">;
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        {...anchorProps}
      >
        {children}
      </motion.a>
    );
  }

  const buttonProps = props as Omit<HTMLMotionProps<"button">, "children">;
  return (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...buttonProps}
    >
      {children}
    </motion.button>
  );
}
