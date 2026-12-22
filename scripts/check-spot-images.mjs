/**
 * image-urls.js の Wikimedia URL を Commons API で確認する。
 * HEAD の連続実行は 429 になりやすいので、ファイル実在と現行サムネイルをまとめて見る。
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const text = fs.readFileSync(path.join(root, 'js/image-urls.js'), 'utf8');

const entries = [];
const re = /(\w+):\s*'(https:\/\/upload\.wikimedia\.org[^']+)'/g;
let m;
while ((m = re.exec(text))) {
  entries.push({ key: m[1], url: m[2] });
}

function fileTitle(url) {
  const decoded = decodeURIComponent(url.split('?')[0]);
  const thumb = decoded.match(/\/(?:commons|ja)\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/([^/]+)\//);
  const direct = decoded.match(/\/(?:commons|ja)\/[0-9a-f]\/[0-9a-f]{2}\/([^/]+)$/);
  const file = thumb?.[1] || direct?.[1];
  return file ? `File:${file.replace(/_/g, ' ')}` : null;
}

function hashMismatch(url) {
  const decoded = decodeURIComponent(url.split('?')[0]);
  const thumb = decoded.match(/\/(?:commons|ja)\/thumb\/([0-9a-f])\/([0-9a-f]{2})\/([^/]+)\//);
  const direct = decoded.match(/\/(?:commons|ja)\/([0-9a-f])\/([0-9a-f]{2})\/([^/]+)$/);
  const parts = thumb || direct;
  if (!parts) return 'unparsed';
  const md5 = crypto.createHash('md5').update(parts[3]).digest('hex');
  if (md5[0] !== parts[1] || md5.slice(0, 2) !== parts[2]) {
    return `${parts[1]}/${parts[2]} -> ${md5[0]}/${md5.slice(0, 2)}`;
  }
  return null;
}

const missing = [];
const stale = [];
const unknown = [];

for (let i = 0; i < entries.length; i += 20) {
  const batch = entries.slice(i, i + 20);
  const titles = batch.map((entry) => fileTitle(entry.url)).filter(Boolean);
  const api = new URL('https://commons.wikimedia.org/w/api.php');
  api.searchParams.set('action', 'query');
  api.searchParams.set('titles', titles.join('|'));
  api.searchParams.set('prop', 'imageinfo');
  api.searchParams.set('iiprop', 'url');
  api.searchParams.set('format', 'json');

  const res = await fetch(api, { headers: { 'User-Agent': 'SenrinomitiCheck/1.0' } });
  if (!res.ok) {
    unknown.push(`batch ${i}: HTTP ${res.status}`);
    continue;
  }
  const data = await res.json();
  const pages = Object.values(data.query?.pages || {});
  const byTitle = new Map(pages.map((page) => [page.title, page]));

  for (const entry of batch) {
    const title = fileTitle(entry.url);
    const hash = hashMismatch(entry.url);
    if (hash) stale.push({ key: entry.key, hash, url: entry.url });
    const page = title ? byTitle.get(title) : null;
    if (!page || page.missing) missing.push({ key: entry.key, title, url: entry.url });
  }

  await new Promise((resolve) => setTimeout(resolve, 400));
}

console.log(`entries ${entries.length} / missing ${missing.length} / staleHash ${stale.length} / unknown ${unknown.length}`);
for (const item of missing) console.log(`MISSING\t${item.key}\t${item.title}`);
for (const item of stale) console.log(`HASH\t${item.key}\t${item.hash}`);
for (const item of unknown) console.log(`UNKNOWN\t${item}`);
