import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "icon";
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" && "bg-[#E50914] text-white hover:bg-[#b50710]",
        variant === "secondary" && "border border-red-200/80 bg-[var(--soft)] text-red-900 hover:bg-red-100 dark:border-red-500/20 dark:bg-red-950/35 dark:text-red-50 dark:hover:bg-red-950/55",
        variant === "ghost" && "text-[var(--foreground)] hover:bg-[var(--soft)] dark:hover:bg-red-950/35",
        variant === "danger" && "bg-[#b50710] text-white hover:bg-[#8f0910] dark:bg-[#cf1621] dark:hover:bg-[#e11d2e]",
        size === "sm" && "h-9 px-3 text-sm",
        size === "md" && "h-11 px-4 text-sm",
        size === "icon" && "h-10 w-10",
        className
      )}
      {...props}
    />
  );
}
