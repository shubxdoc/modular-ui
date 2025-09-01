import Link from "next/link";
import { Button } from "./ui/button";
import { Icons } from "./icons";
import { MainNav } from "./main-nav";
import { ModeSwitcher } from "./mode-switcher";
import { siteConfig } from "@/config/site";

export const Navbar = () => {
  const navItems = [
    { href: "/docs", label: "Components" },
    { href: "/docs/blocks/signin", label: "Templates" },
  ];

  return (
    <div className="sticky inset-x-0 top-0 z-50">
      <div className="max-w-screen-xl mx-auto w-full px-4 py-2.5 relative">
        <div className="relative z-10 flex items-center justify-between w-full gap-2">
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" className="size-8">
              <Link href="/" className="select-none">
                <Icons.logo className="size-6" />
              </Link>
            </Button>
            <MainNav items={navItems} className="hidden lg:flex" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <Button asChild variant="ghost" size="icon" className="size-8">
              <Link href={siteConfig.links.github} className="select-none">
                <Icons.github className="size-5" />
              </Link>
            </Button>
            <ModeSwitcher />
          </div>
        </div>
      </div>
    </div>
  );
};
