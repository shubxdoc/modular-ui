// source.config.ts
import {
  defineCollections,
  frontmatterSchema,
  metaSchema
} from "fumadocs-mdx/config";
import { z } from "zod";
var customFrontmatter = frontmatterSchema.extend({
  icon: z.string().optional().default("no-icon")
});
var docs = defineCollections({
  type: "doc",
  dir: "src/content/docs",
  schema: customFrontmatter
  // use custom schema
});
var meta = defineCollections({
  type: "meta",
  dir: "src/content/docs",
  schema: metaSchema
});
export {
  docs,
  meta
};
