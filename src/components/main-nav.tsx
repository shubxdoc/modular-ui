"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Link as ViewTransitionLink } from "next-view-transitions";

export const MainNav = ({
  items,
  className,
}: React.ComponentProps<"nav"> & {
  items: { href: string; label: string }[];
}) => {
  const pathname = usePathname();
  return (
    <nav className={cn("items-center gap-0.5", className)}>
      {items.map((item) => (
        <Button key={item.href} variant="ghost" asChild size="sm">
          <ViewTransitionLink
            href={item.href}
            className={cn(pathname === item.href && "text-primary")}
          >
            {item.label}
          </ViewTransitionLink>
        </Button>
      ))}
    </nav>
  );
};
