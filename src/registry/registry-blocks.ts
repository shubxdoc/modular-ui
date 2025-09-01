import type { Registry } from "./schema";

export const block: Registry = [
  {
    name: "signin",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "separator"],
    files: [
      {
        path: "src/components/modular-ui/blocks/signin/index.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/blocks/signin/auth-form.tsx",
        type: "registry:component",
      },
      {
        path: "src/components/modular-ui/blocks/signin/social-login.tsx",
        type: "registry:component",
      },
    ],
  },
];
