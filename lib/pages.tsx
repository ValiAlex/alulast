import fs from 'node:fs';
import path from 'node:path';
import { createElement, type CSSProperties, type ReactNode } from 'react';
import manifest from '@/content/manifest.json';

// Page snapshots produced by scripts/import-site.mjs.
export type HeadNode = { tag: string; attrs: Record<string, string>; html: string };
export type WpPage = {
  route: string;
  htmlAttrs: Record<string, string>;
  bodyAttrs: Record<string, string>;
  head: HeadNode[];
  body: string;
};

const routes = manifest as Record<string, string>;

export const allRoutes = () => Object.keys(routes);

export function loadPage(slug: string[] | undefined): WpPage | null {
  const route = (slug ?? []).map(decodeURIComponent).join('/');
  const key = route === '__404' ? '__404' : routes[route];
  if (!key) return null;
  const file = path.join(process.cwd(), 'content', 'pages', `${key}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const ATTR_NAMES: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  charset: 'charSet',
  'http-equiv': 'httpEquiv',
  crossorigin: 'crossOrigin',
  referrerpolicy: 'referrerPolicy',
  hreflang: 'hrefLang',
  fetchpriority: 'fetchPriority',
  imagesrcset: 'imageSrcSet',
  imagesizes: 'imageSizes',
  nomodule: 'noModule',
  tabindex: 'tabIndex',
  itemprop: 'itemProp',
};
const BOOLEAN_ATTRS = new Set(['async', 'defer', 'nomodule']);

function parseStyle(style: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of style.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const name = prop.startsWith('--') ? prop : prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[name] = decl.slice(i + 1).trim();
  }
  return out as CSSProperties;
}

/** Converts raw HTML attributes to React props (event-handler strings are dropped). */
export function toProps(attrs: Record<string, string>) {
  const props: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(attrs)) {
    if (/^on/i.test(name)) continue;
    if (name === 'style') props.style = parseStyle(value);
    else if (BOOLEAN_ATTRS.has(name)) props[ATTR_NAMES[name] ?? name] = true;
    else props[ATTR_NAMES[name] ?? name] = value;
  }
  return props;
}

export function renderHead(nodes: HeadNode[]): ReactNode[] {
  return nodes.map(({ tag, attrs, html }, i) => {
    const props = { key: i, ...toProps(attrs) };
    if (tag === 'title') return createElement('title', props, html);
    if (html && ['script', 'style', 'noscript'].includes(tag)) {
      return createElement(tag, { ...props, dangerouslySetInnerHTML: { __html: html } });
    }
    return createElement(tag, props);
  });
}

/** Full WordPress document: original <html>/<head>/<body> attributes and markup. */
export function WpDocument({ page, children }: { page: WpPage; children: ReactNode }) {
  return (
    <html {...toProps(page.htmlAttrs)} suppressHydrationWarning>
      <head>{renderHead(page.head)}</head>
      <body {...toProps(page.bodyAttrs)} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

/**
 * Original body markup. `display: contents` keeps the wrapper out of layout; scripts in it
 * run during the initial HTML parse exactly as on WordPress, and all links are plain <a>,
 * so every navigation is a full page load like the original site.
 */
export function WpBody({ page }: { page: WpPage }) {
  return (
    <div
      id="wp-body"
      style={{ display: 'contents' }}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: page.body }}
    />
  );
}
