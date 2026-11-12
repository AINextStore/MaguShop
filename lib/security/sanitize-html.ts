/**
 * Allowlist sanitizer for HTML that comes from WooCommerce product fields.
 *
 * Every tag in the output is rebuilt here from an allowed name and validated
 * attributes; nothing from the source markup is copied through as markup.
 * Script, style and embed blocks are dropped together with their content.
 */

const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "span",
  "div",
  "ul",
  "ol",
  "li",
  "h2",
  "h3",
  "h4",
  "h5",
  "blockquote",
  "a",
  "img",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "hr",
  "small",
  "sup",
  "sub",
]);

const VOID_TAGS = new Set(["br", "img", "hr"]);

const DROP_WITH_CONTENT =
  /<(script|style|iframe|object|embed|noscript|template|svg|math|form|textarea|select|button)\b[\s\S]*?<\/\1\s*>/gi;

function escapeText(value: string): string {
  return value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttribute(value: string): string {
  return value
    .replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function readAttribute(attributes: string, name: string): string | null {
  const pattern = new RegExp(
    `(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`,
    "i",
  );
  const match = pattern.exec(attributes);
  if (!match) return null;
  return (match[1] ?? match[2] ?? match[3] ?? "").trim();
}

function safeUrl(value: string | null, allowRelative: boolean): string | null {
  if (!value) return null;
  // Control characters and whitespace can hide a scheme such as "java\tscript:".
  const compact = value.replace(/[\u0000-\u0020\u007f]/g, "");
  if (/^https?:\/\//i.test(compact)) return compact;
  if (allowRelative && /^(mailto:|tel:)/i.test(compact)) return compact;
  if (allowRelative && /^[/#]/.test(compact) && !compact.startsWith("//")) {
    return compact;
  }
  return null;
}

function rebuildTag(name: string, attributes: string, closing: boolean): string {
  if (!ALLOWED_TAGS.has(name)) return "";
  if (closing) return VOID_TAGS.has(name) ? "" : `</${name}>`;

  if (name === "a") {
    const href = safeUrl(readAttribute(attributes, "href"), true);
    if (!href) return "<a>";
    const external = /^https?:\/\//i.test(href);
    return `<a href="${escapeAttribute(href)}"${
      external ? ' rel="noopener noreferrer nofollow"' : ""
    }>`;
  }

  if (name === "img") {
    const src = safeUrl(readAttribute(attributes, "src"), false);
    if (!src) return "";
    const alt = readAttribute(attributes, "alt") ?? "";
    return `<img src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}" loading="lazy">`;
  }

  return `<${name}>`;
}

export function sanitizeHtml(input: string | null | undefined): string {
  if (!input) return "";

  const source = input
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(DROP_WITH_CONTENT, "");

  const tagPattern = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  let output = "";
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = tagPattern.exec(source)) !== null) {
    output += escapeText(source.slice(cursor, match.index));
    output += rebuildTag(match[2].toLowerCase(), match[3] ?? "", match[1] === "/");
    cursor = match.index + match[0].length;
  }
  output += escapeText(source.slice(cursor));

  return output;
}
