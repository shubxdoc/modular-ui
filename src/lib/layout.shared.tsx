import { Icons } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { DocsLayoutProps } from "fumadocs-ui/layouts/notebook";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { source } from "./source";

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: (
      <div className="flex items-center gap-2 p-2">
        <Icons.logo className="size-5" />
        <span className="font-medium [.uwu_&]:hidden text-base">
          {siteConfig.name}
        </span>
      </div>
    ),
  },
  links: [
    {
      text: "Docs",
      url: "/docs",
    },
    {
      text: "Components",
      url: "/docs/components/ai-input",
    },
    {
      type: "icon",
      url: siteConfig.links.github,
      text: "Github",
      icon: <Icons.github className="size-5" aria-hidden />,
      external: true,
    },
  ],
};

export const docsOptions: DocsLayoutProps = {
  ...baseOptions,
  tree: source.pageTree,
  sidebar: {
    tabs: false,
    className: "bg-background border-none [&_a]:rounded-md",
  },
};
