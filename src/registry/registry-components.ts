import type { Registry } from "./schema";

export const component: Registry = [
  {
    name: "ai-input-1",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["textarea"],
    files: [
      {
        path: "src/components/modular-ui/ai-input/ai-input-1.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/ai-input/index.ts",
        type: "registry:component",
      },
      {
        path: "src/hooks/use-auto-resize-textarea.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "ai-input-2",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["textarea"],
    files: [
      {
        path: "src/components/modular-ui/ai-input/ai-input-2.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/ai-input/index.ts",
        type: "registry:component",
      },
      {
        path: "src/hooks/use-auto-resize-textarea.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "ai-input-3",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["textarea"],
    files: [
      {
        path: "src/components/modular-ui/ai-input/ai-input-3.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/ai-input/index.ts",
        type: "registry:component",
      },
      {
        path: "src/hooks/use-auto-resize-textarea.ts",
        type: "registry:hook",
      },
    ],
  },

  {
    name: "alert-1",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/alert/alert-1.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/alert/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "alert-2",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/alert/alert-2.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/alert/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "alert-3",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/alert/alert-3.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/alert/index.ts",
        type: "registry:component",
      },
    ],
  },

  {
    name: "button-with-arrow",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/modular-ui/buttons/button-with-arrow.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/buttons/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "gradient-button",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/modular-ui/buttons/gradient-button.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/buttons/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "shimmer-button",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/modular-ui/buttons/shimmer-button.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/buttons/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "interactive-hover-button",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/modular-ui/buttons/interactive-hover-button.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/buttons/index.ts",
        type: "registry:component",
      },
    ],
  },

  {
    name: "simple-card",
    type: "registry:component",
    dependencies: [
      "@/components/ui/avatar",
      "@/components/ui/button",
      "@/components/ui/card",
    ],
    registryDependencies: ["avatar", "button", "card"],
    files: [
      {
        path: "src/components/modular-ui/card/simple-card.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/card/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "preview-card",
    type: "registry:component",
    dependencies: ["@/lib/utils", "lucide-react", "next/image", "next/link"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/card/preview-card.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/card/index.ts",
        type: "registry:component",
      },
    ],
  },

  {
    name: "text-circle",
    type: "registry:component",
    dependencies: ["motion/react", "@/lib/utils"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/text/text-circle.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/text/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "animated-underline-text",
    type: "registry:component",
    dependencies: ["motion/react", "@/lib/utils", "react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/text/animated-underline-text.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/text/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "text-blur-in",
    type: "registry:component",
    dependencies: ["motion/react", "react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/text/text-blur-in.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/text/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "text-loop",
    type: "registry:component",
    dependencies: ["motion/react", "@/lib/utils", "react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/text/text-loop.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/text/index.ts",
        type: "registry:component",
      },
    ],
  },
  {
    name: "text-loop",
    type: "registry:component",
    dependencies: ["motion/react", "@/lib/utils", "react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/text/text-loop.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    name: "theme-toggler",
    type: "registry:component",
    dependencies: ["react", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/theme-toggler/index.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    name: "faq",
    type: "registry:component",
    dependencies: ["react", "@/components/ui/accordion"],
    registryDependencies: ["accordion"],
    files: [
      {
        path: "src/components/modular-ui/faq/index.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    name: "background-gradient",
    type: "registry:component",
    dependencies: ["react", "@/lib/utils"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/background-gradient.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    name: "background-plus",
    type: "registry:component",
    dependencies: ["react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/background-plus.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    name: "bento-grid",
    type: "registry:component",
    dependencies: ["react", "motion/react", "lucide-react", "@/lib/utils"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/bento-grid.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    name: "logo-cloud",
    type: "registry:component",
    dependencies: ["react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/modular-ui/logo-cloud.tsx",
        type: "registry:component",
      },
    ],
  },
];
