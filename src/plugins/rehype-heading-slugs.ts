import type { Root } from "hast";
import { visit } from "unist-util-visit";
import slugify from "slugify";
import type { Plugin } from "unified";
import { toText } from "hast-util-to-text";

export const rehypeHeadingSlugs: Plugin<[], Root> = () => {
  const usedIds = new Set<string>();

  return (tree) => {
    visit(tree, "element", (node) => {
      if (!/^h[1-6]$/.test(node.tagName)) return;

      const text = toText(node);
      const base = slugify(text, {
        lower: true,
        strict: true,
        locale: "de",
      });

      let id = base;
      let suffix = 1;

      while (usedIds.has(id)) {
        id = `${base}-${suffix++}`;
      }

      usedIds.add(id);

      node.properties.id = id;
    });
  };
};
