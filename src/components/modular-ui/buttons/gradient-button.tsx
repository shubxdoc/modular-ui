import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface Btn15Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export default function GradientButton({
  className,
  label = "Explore Components",
  ...props
}: Btn15Props) {
  return (
    <Button
      className={cn(
        "relative h-10 px-4 overflow-hidden",
        "transition-all duration-200",
        "group",
        className
      )}
      {...props}
    >
      {/* Gradient background effect */}
      <div
        className={cn(
          "absolute inset-0",
          "bg-linear-to-r from-indigo-300 via-purple-300 to-pink-300 opacity-80 dark:opacity-45",
          "group-hover:opacity-100 dark:group-hover:opacity-100",
          "blur-[2.5px] transition-opacity duration-500"
        )}
      />

      {/* Content */}
      <div className="relative flex items-center justify-center gap-2">
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </div>
    </Button>
  );
}
