import type { Root } from "hast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

export interface Options {
  base: string;
}

const urlAttribute = { a: "href", img: "src" } as const;

export const rehypePrefixBase: Plugin<[Options], Root> = ({ base }) => {
  const prefix = base.replace(/\/+$/, "");
  if (!prefix) return;

  const isPrefixed = (url: string) =>
    url.startsWith(prefix) && /^(?:$|[/?#])/.test(url.slice(prefix.length));

  const needsPrefix = (url: string) =>
    url.startsWith("/") && !url.startsWith("//") && !isPrefixed(url);

  return (tree) => {
    visit(tree, "element", (node) => {
      const attr = urlAttribute[node.tagName as keyof typeof urlAttribute];
      if (!attr) return;

      const value = node.properties[attr];
      if (typeof value === "string" && needsPrefix(value)) {
        node.properties[attr] = prefix + value;
      }
    });
  };
};
