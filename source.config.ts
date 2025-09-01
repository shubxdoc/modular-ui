import {
  defineCollections,
  frontmatterSchema,
  metaSchema,
} from "fumadocs-mdx/config";
import { z } from "zod";

const customFrontmatter = frontmatterSchema.extend({
  icon: z.string().optional().default("no-icon"),
});

export const docs = defineCollections({
  type: "doc",
  dir: "src/content/docs",
  schema: customFrontmatter, // use custom schema
});

export const meta = defineCollections({
  type: "meta",
  dir: "src/content/docs",
  schema: metaSchema,
});
