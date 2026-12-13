import type { ComponentProps } from "react";
import { cn } from "@/shared/utils";
import styles from "./badge.module.css";

type BadgeProps = ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "destructive" | "outline";
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      {...props}
      data-slot="badge"
      data-variant={variant}
      className={cn(styles.badge, className)}
    />
  );
}
