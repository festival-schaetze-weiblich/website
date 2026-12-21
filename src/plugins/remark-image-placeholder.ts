import { visit } from "unist-util-visit";
import type { Root, Paragraph } from "mdast";
import type { Plugin } from "unified";

const RE = /^\[\[image:(.+)\]\]$/;
const ALLOWED = new Set(["sizes", "widths", "class"]);

const ident = (name: string) => ({ type: "Identifier", name });

export const remarkImagePlaceholder: Plugin<[], Root> = () => (tree) => {
  const imports: any[] = []; // eslint-disable-line

  visit(tree, "paragraph", (node: Paragraph, index, parent) => {
    if (!parent || index === undefined) return;
    if (node.children.length !== 1 || node.children[0].type !== "text") return;

    const match = node.children[0].value.trim().match(RE);
    if (!match) return;

    const [rawSrc, ...rest] = match[1].split("|").map((s) => s.trim());

    let src = rawSrc;
    if (!src.startsWith(".") && !src.startsWith("/")) src = `./${src}`;

    let alt = "";
    const options: Record<string, string> = {};
    rest.forEach((part, i) => {
      const eq = part.indexOf("=");
      if (eq === -1 && i === 0) {
        alt = part;
      } else if (eq > 0) {
        const key = part.slice(0, eq).trim();
        if (ALLOWED.has(key)) options[key] = part.slice(eq + 1).trim();
      }
    });

    const name = `__articleImage${imports.length}`;

    // import __articleImage0 from "./image.jpg";
    imports.push({
      type: "mdxjsEsm",
      value: `import ${name} from ${JSON.stringify(src)};`,
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ImportDeclaration",
              specifiers: [
                { type: "ImportDefaultSpecifier", local: ident(name) },
              ],
              source: { type: "Literal", value: src, raw: JSON.stringify(src) },
            },
          ],
        },
      },
    });

    // <ArticleImage image={__articleImage0} alt="..." />
    parent.children[index] = {
      type: "mdxJsxFlowElement",
      name: "ArticleImage",
      attributes: [
        {
          type: "mdxJsxAttribute",
          name: "image",
          value: {
            type: "mdxJsxAttributeValueExpression",
            value: name,
            data: {
              estree: {
                type: "Program",
                sourceType: "module",
                body: [
                  { type: "ExpressionStatement", expression: ident(name) },
                ],
              },
            },
          },
        },
        { type: "mdxJsxAttribute", name: "alt", value: alt },
        ...Object.entries(options).map(([name, value]) => ({
          type: "mdxJsxAttribute",
          name,
          value,
        })),
      ],
      children: [],
    } as any; // eslint-disable-line
  });

  tree.children.unshift(...imports);
};
