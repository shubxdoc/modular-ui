import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface BackgroundGradientProps extends HTMLAttributes<HTMLDivElement> {
  gradientFrom?: string;
  gradientTo?: string;
  gradientSize?: string;
  gradientPosition?: string;
  gradientStop?: string;
}

export const BackgroundGradient = ({
  className,
  gradientFrom = "#242442",
  gradientTo = "#000",
  gradientSize = "125% 125%",
  gradientPosition = "50% 10%",
  gradientStop = "40%",
}: BackgroundGradientProps) => {
  return (
    <div
      className={cn("absolute inset-0 w-full h-full -z-10 bg-white", className)}
      style={{
        background: `radial-gradient(${gradientSize} at ${gradientPosition}, ${gradientFrom} ${gradientStop}, ${gradientTo} 100%)`,
      }}
    />
  );
};
