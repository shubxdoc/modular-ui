import { registry } from "@/registry";
import { promises as fs } from "fs";
import type { z } from "zod";
import type { registryItemFileSchema } from "@/registry/schema";
import path from "path";

const REGISTRY_BASE_PATH = process.cwd();
const PUBLIC_FOLDER_BASE_PATH = "public/r";

type File = z.infer<typeof registryItemFileSchema>;

async function writeFileRecursive(filePath: string, data: string) {
  const dir = path.dirname(filePath);

  try {
    await fs.mkdir(dir, { recursive: true });

    await fs.writeFile(filePath, data, "utf-8");
    console.log(`✅ file written to ${filePath}`);
  } catch (error) {
    console.error(`❌ Error writing file ${filePath}`);
    console.error(error);
  }
}

// Normalize file paths: remove leading slash + strip src/
function normalizeForRegistry(p: string) {
  return p.replace(/^src\//, "").replace(/^\/+/, "");
}

const getComponentFiles = async (files: File[], registryType: string) => {
  const fileArrayPromises = (files ?? []).map(async (file) => {
    if (typeof file === "string") {
      const normalizedPath = file.startsWith("/") ? file.slice(1) : file;
      const filePath = path.join(REGISTRY_BASE_PATH, normalizedPath); // keep src/ for fs
      const fileContent = await fs.readFile(filePath, "utf-8");
      const fileName = path.basename(normalizedPath);

      return {
        type: registryType,
        content: fileContent,
        path: normalizeForRegistry(normalizedPath), // strip src/ for JSON
        target: `components/modular-ui/${fileName}`,
      };
    }

    const normalizedPath = file.path.startsWith("/")
      ? file.path.slice(1)
      : file.path;

    const filePath = path.join(REGISTRY_BASE_PATH, normalizedPath); // keep src/ for fs
    const fileContent = await fs.readFile(filePath, "utf-8");
    const fileName = path.basename(normalizedPath);

    const getTargetPath = (type: string, normalizedPath: string) => {
      const relative = normalizeForRegistry(normalizedPath);
      switch (type) {
        case "registry:hook":
          return `hooks/${path.basename(relative)}`;
        case "registry:lib":
          return `lib/${path.basename(relative)}`;
        case "registry:block":
          return `blocks/${path.basename(relative)}`;
        default:
          // Preserve full subpath under components/
          return `components/${relative.replace(/^components\//, "")}`;
      }
    };

    const fileType =
      typeof file === "string" ? registryType : file.type || registryType;

    return {
      type: fileType,
      content: fileContent,
      path: normalizeForRegistry(normalizedPath),
      target:
        typeof file === "string"
          ? getTargetPath(registryType, normalizedPath)
          : normalizeForRegistry(
              file.target || getTargetPath(fileType, normalizedPath)
            ),
    };
  });

  return Promise.all(fileArrayPromises);
};

const main = async () => {
  for (let i = 0; i < registry.length; i++) {
    const component = registry[i];
    const files = component.files;

    if (!files) throw new Error("No files found for component");

    const filesArray = await getComponentFiles(files, component.type);

    const json = JSON.stringify(
      {
        ...component,
        files: filesArray,
      },
      null,
      2
    );

    const jsonPath = `${PUBLIC_FOLDER_BASE_PATH}/${component.name}.json`;
    await writeFileRecursive(jsonPath, json);
  }
};

main()
  .then(() => console.log("🎉 done"))
  .catch((err) => console.error(err));
