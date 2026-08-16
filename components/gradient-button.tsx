"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import React from "react";

interface GradientButtonProps extends HTMLMotionProps<"button"> {
  variant?: "filled" | "outline";
  size?: "default" | "lg" | "sm" | "md";
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function GradientButton({
  variant = "filled",
  size = "default",
  href,
  children,
  className,
  ...props
}: GradientButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-sm",
    default: "px-7 py-3 text-sm",
    lg: "px-9 py-4 text-base",
  };

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 cursor-pointer select-none",
    sizeClasses[size],
    variant === "filled" && [
      "bg-brand-gradient text-white",
      "shadow-lg shadow-blue-700/25",
      "hover:shadow-xl hover:shadow-blue-700/30",
    ],
    variant === "outline" && [
      "bg-transparent text-blue-700 border-2 border-blue-700/30",
      "hover:border-blue-700/60 hover:bg-blue-700/5",
    ],
    className
  );

  const motionProps = {
    whileHover: { scale: 1.04, y: -1 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring" as const, stiffness: 400, damping: 20 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        {...motionProps}
        {...(props as HTMLMotionProps<"a">)}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={baseClasses} {...motionProps} {...props}>
      {children}
    </motion.button>
  );
}
