// Converts the wget/Chrome mirror of alulast.com into this Next.js project:
//   - every static asset  -> public/ (same paths, query strings stripped)
//   - every page          -> content/pages/<route>.json (html/body attrs, head nodes, body html)
//   - every Elementor form -> content/forms.json (field labels, used to build the emails)
//   - captured AJAX data  -> content/ajax.json (WP Go Maps markers, TranslatePress strings)
//
// Usage: node scripts/import-site.mjs <mirror-dir>   (mirror-dir contains alulast.com/ and capture.json)
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const mirror = path.resolve(process.argv[2] ?? '');
const site = path.join(mirror, 'alulast.com');
const root = path.resolve(import.meta.dirname, '..');
const publicDir = path.join(root, 'public');
const contentDir = path.join(root, 'content');
if (!fs.existsSync(site)) throw new Error(`No alulast.com/ inside ${mirror}`);

const ORIGIN_RE = /(?:https?:)?\/\/alulast\.com\//g;
const ORIGIN_ESCAPED_RE = /(?:https?:)?\\\/\\\/alulast\.com\\\//g;
const relativize = (s) => s.replace(ORIGIN_RE, '/').replace(ORIGIN_ESCAPED_RE, '\\/');

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );

// ---------------------------------------------------------------- assets
fs.rmSync(publicDir, { recursive: true, force: true });
const pageFiles = [];
for (const file of walk(site)) {
  const rel = path.relative(site, file);
  if (path.basename(rel) === 'index.html' || rel.endsWith('index.html.html')) {
    pageFiles.push(rel);
    continue;
  }
  // wget keeps "?ver=x" in file names and -E appends ".css" after it.
  const clean = rel.replace(/\?.*$/, '');
  const dest = path.join(publicDir, clean);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (/\.(css|js)$/.test(clean)) {
    fs.writeFileSync(dest, relativize(fs.readFileSync(file, 'utf8')));
  } else {
    fs.copyFileSync(file, dest);
  }
}

// ---------------------------------------------------------------- pages
const decodeCfEmail = (hex) => {
  const key = parseInt(hex.slice(0, 2), 16);
  let out = '';
  for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return out;
};

// Head tags that only make sense on a WordPress server.
const DROP_HEAD = [
  'meta[charset]',
  'meta[name="viewport"]',
  'meta[name="generator"]',
  'link[rel="EditURI"]',
  'link[rel="wlwmanifest"]',
  'link[rel="https://api.w.org/"]',
  'link[rel="shortlink"]',
  'link[rel="alternate"][type="application/json"]',
  'link[rel="alternate"][type="application/json+oembed"]',
  'link[rel="alternate"][type="text/xml+oembed"]',
  'link[rel="alternate"][type="application/rss+xml"]',
  'link[rel="dns-prefetch"][href*="alulast.com"]',
];
// SEO tags keep the absolute production URLs.
const KEEP_ABSOLUTE = 'link[rel="canonical"], link[rel="alternate"][hreflang], meta, script[type="application/ld+json"]';

const forms = {};
const manifest = {};
fs.rmSync(path.join(contentDir, 'pages'), { recursive: true, force: true });
fs.mkdirSync(path.join(contentDir, 'pages'), { recursive: true });

for (const rel of pageFiles.sort()) {
  const route = path.dirname(rel) === '.' ? '' : path.dirname(rel).replace(/\\/g, '/');
  const html = fs.readFileSync(path.join(site, rel), 'utf8');
  const $ = cheerio.load(html);

  // Cloudflare e-mail obfuscation only works behind Cloudflare: decode it.
  $('[data-cfemail]').each((_, el) => {
    $(el).replaceWith(decodeCfEmail($(el).attr('data-cfemail')));
  });
  $('a[href*="/cdn-cgi/l/email-protection#"]').each((_, el) => {
    const hex = $(el).attr('href').split('#')[1];
    $(el).attr('href', `mailto:${decodeCfEmail(hex)}`);
  });

  // WordPress-server-only scripts.
  $('script[src*="/cdn-cgi/"], script[type="speculationrules"], script[id^="rocket-"]').remove();
  $('script').each((_, el) => {
    if (/RocketBrowserCompatibilityChecker|RocketPreloadLinks/.test($(el).html() ?? '')) $(el).remove();
  });
  $(DROP_HEAD.join(',')).remove();

  // Async font loading trick (onload="this.media='all'") can't be rendered by React: load directly.
  $('link[onload]').each((_, el) => {
    if (/media\s*=\s*'all'/.test($(el).attr('onload'))) $(el).attr('media', 'all');
    $(el).removeAttr('onload');
  });

  // Elementor forms: remember field order + labels so the API can label submitted values.
  $('form.elementor-form').each((_, el) => {
    const f = $(el);
    const key = `${f.find('[name="post_id"]').val()}:${f.find('[name="form_id"]').val()}`;
    if (forms[key]) return;
    const fields = [];
    f.find('.elementor-field-group').each((_, g) => {
      const input = $(g).find('[name^="form_fields["]').first();
      if (!input.length) return;
      const label =
        $(g).find('label.elementor-field-label').first().text().trim() ||
        input.attr('placeholder')?.trim() ||
        (input.attr('type') === 'file' ? 'Attachment' : input.attr('name'));
      fields.push({ name: input.attr('name').replace(/\[\]$/, ''), label, type: input.attr('type') ?? input.prop('tagName').toLowerCase() });
    });
    forms[key] = { name: f.attr('name') ?? '', page: route, fields };
  });

  // Relative URLs everywhere except SEO tags.
  const keep = new Set($(KEEP_ABSOLUTE).toArray());
  $('*').each((_, el) => {
    if (keep.has(el)) return;
    for (const [k, v] of Object.entries(el.attribs ?? {})) {
      if (v.includes('alulast.com')) el.attribs[k] = relativize(v);
    }
  });
  $('script:not([type="application/ld+json"]), style').each((_, el) => {
    const s = $(el).html();
    if (s && s.includes('alulast.com')) $(el).html(relativize(s));
  });

  const head = $('head')
    .children()
    .toArray()
    // <title> is rendered by React as text, so store it decoded.
    .map((el) => ({ tag: el.tagName, attrs: el.attribs, html: (el.tagName === 'title' ? $(el).text() : $(el).html()) ?? '' }));

  const page = {
    route,
    htmlAttrs: $('html').attr() ?? {},
    bodyAttrs: $('body').attr() ?? {},
    head,
    body: $('body').html(),
  };
  const key = route === '' ? 'index' : route.replace(/\//g, '__');
  fs.writeFileSync(path.join(contentDir, 'pages', `${key}.json`), JSON.stringify(page));
  if (route !== '__404') manifest[route] = key;
}

fs.writeFileSync(path.join(contentDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
fs.writeFileSync(path.join(contentDir, 'forms.json'), JSON.stringify(forms, null, 2));

// ---------------------------------------------------------------- captured AJAX
const capture = JSON.parse(fs.readFileSync(path.join(mirror, 'capture.json'), 'utf8'));
const maps = {};
const translations = {};
for (const x of capture.xhr) {
  const u = new URL(x.url);
  if (u.pathname.includes('/wp-json/wpgmza/')) {
    maps[u.pathname.replace(/^\/fr\//, '/')] = JSON.parse(relativize(x.body));
  } else if (u.pathname.endsWith('trp-ajax.php') && x.body.startsWith('[')) {
    for (const t of JSON.parse(x.body)) translations[t.original] = t;
  }
}
fs.writeFileSync(path.join(contentDir, 'ajax.json'), JSON.stringify({ maps, translations }, null, 1));

console.log(`pages: ${pageFiles.length}, forms: ${Object.keys(forms).length}, map endpoints: ${Object.keys(maps).length}, translations: ${Object.keys(translations).length}`);
