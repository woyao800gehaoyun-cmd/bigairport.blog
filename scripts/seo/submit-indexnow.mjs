/**
 * IndexNow URL submission helper for Bing / Edge / Yandex ecosystems.
 * Usage: node scripts/seo/submit-indexnow.mjs
 * Note: Submitting URLs notifies search engines of new/updated pages; it does not guarantee indexing or ranking.
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'bigairport.blog';
const KEY = 'ba2026f27c83e9eaecbigairportblog9041';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_FILE = path.resolve('dist/sitemap-0.xml');

if (!fs.existsSync(SITEMAP_FILE)) {
  console.error('Missing dist/sitemap-0.xml. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_FILE, 'utf8');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls,
};

if (process.argv.includes('--dry-run') || !process.argv.includes('--send')) {
  console.log(`[IndexNow Dry Run] Prepared ${urls.length} canonical URLs for ${HOST}`);
  console.log(`Key location: ${KEY_LOCATION}`);
  console.log('Run with --send after deploying to production to notify api.indexnow.org.');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status}`);
