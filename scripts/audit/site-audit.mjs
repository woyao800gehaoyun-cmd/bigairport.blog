import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('FAIL: dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

const errors = [];
const warnings = [];

// 1. Required root artifacts
const requiredFiles = [
  'index.html',
  '404.html',
  'robots.txt',
  'rss.xml',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'favicon.svg',
  '_headers',
  '_redirects',
  'ba2026f27c83e9eaecbigairportblog9041.txt',
  'pagefind/pagefind.js',
];

for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required build output: ${rel}`);
  }
}

// 2. robots.txt check
const robotsPath = path.join(distDir, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (robots.includes('Disallow: /\n') || robots.includes('Disallow: /\r')) {
    errors.push('robots.txt blocks entire site (Disallow: /)');
  }
  if (!robots.includes('https://bigairport.blog/sitemap-index.xml')) {
    errors.push('robots.txt missing canonical Sitemap URL');
  }
}

// 3. Collect all HTML pages
const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(distDir);

// Build valid route set for internal link validation
const validRoutes = new Set(['/']);
for (const f of htmlFiles) {
  const rel = path.relative(distDir, f).replace(/\\/g, '/');
  if (rel === 'index.html') validRoutes.add('/');
  else if (rel.endsWith('/index.html')) validRoutes.add('/' + rel.slice(0, -'index.html'.length));
  else validRoutes.add('/' + rel);
}
// Static public routes
validRoutes.add('/rss.xml');
validRoutes.add('/sitemap-index.xml');
validRoutes.add('/robots.txt');

let jsonLdCount = 0;
let brokenLinks = 0;
const titles = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const isNoindexAllowed = rel === '404.html' || rel === 'search/index.html';

  // Title check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    errors.push(`${rel}: missing <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) warnings.push(`Duplicate title "${t}" in ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }

  // Meta description check
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    errors.push(`${rel}: missing meta description`);
  }

  // H1 check
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`${rel}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  // Canonical check
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || !canonMatch[1].startsWith('https://bigairport.blog/')) {
    errors.push(`${rel}: missing or invalid canonical URL`);
  }

  // Noindex leak check on indexable pages
  if (!isNoindexAllowed && /content="[^"]*noindex/i.test(html)) {
    errors.push(`${rel}: unexpected noindex directive on indexable page`);
  }

  // JSON-LD validity check
  const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const b of ldBlocks) {
    try {
      JSON.parse(b[1]);
      jsonLdCount++;
    } catch {
      errors.push(`${rel}: invalid JSON-LD block`);
    }
  }

  // Internal link check
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith('/_astro/') || href.startsWith('/images/') || href.startsWith('/pagefind/') || href === '/favicon.svg') continue;
    const normalized = href.endsWith('/') || href.includes('.') ? href : `${href}/`;
    if (!validRoutes.has(normalized) && !validRoutes.has(href)) {
      brokenLinks++;
      errors.push(`${rel}: broken internal link -> ${href}`);
    }
  }
}

// 4. Sitemap URL check
let sitemapUrls = 0;
const smPath = path.join(distDir, 'sitemap-0.xml');
if (fs.existsSync(smPath)) {
  const sm = fs.readFileSync(smPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  sitemapUrls = locs.length;
  for (const loc of locs) {
    if (!loc.startsWith('https://bigairport.blog/')) {
      errors.push(`Sitemap contains non-canonical domain: ${loc}`);
    }
    if (loc.includes('/404') || loc.includes('/search/')) {
      errors.push(`Sitemap should exclude utility page: ${loc}`);
    }
  }
}

// 5. Article count & character report
const articlesDir = path.resolve('src/content/articles');
const articleFiles = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.md'));
let totalArticleChars = 0;
for (const af of articleFiles) {
  const raw = fs.readFileSync(path.join(articlesDir, af), 'utf8');
  const body = raw.replace(/^---[\s\S]*?---/, '').replace(/\s+/g, '');
  totalArticleChars += body.length;
}

console.log('=== bigairport.blog Automated Audit Summary ===');
console.log(`Built HTML pages:       ${htmlFiles.length}`);
console.log(`Original articles:      ${articleFiles.length} (${totalArticleChars.toLocaleString()} chars)`);
console.log(`Sitemap canonical URLs: ${sitemapUrls}`);
console.log(`Valid JSON-LD blocks:   ${jsonLdCount}`);
console.log(`Broken internal links:  ${brokenLinks}`);
console.log(`Warnings:               ${warnings.length}`);
console.log(`Errors:                 ${errors.length}`);

if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.log('  - ' + w));
}

if (errors.length) {
  console.error('\nErrors:');
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}

console.log('\nALL AUTOMATED CHECKS PASSED!');
