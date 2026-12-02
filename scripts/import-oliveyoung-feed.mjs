import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateOfficialImageUrl } from './oliveyoung-affiliate.mjs';

/**
 * Official Olive Young Global Product DataFeed Importer (Rakuten Advertising / Involve Asia CSV or TSV)
 *
 * Usage:
 *   node fruitsbasket-company/scripts/import-oliveyoung-feed.mjs <path-to-feed.csv> [--dry-run]
 *
 * After publisher approval on Rakuten Advertising or Involve Asia, download the official
 * Olive Young Global DataFeed CSV/TSV and run this script. It matches each curated pick by
 * `feedMatchKeywords`, validates the official CDN image URL against `allowedImageHosts`, and
 * updates `officialFeedImageUrl`, `customAffiliateUrl`, and `priceUsd` in `oliveyoung-picks.json`.
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PICKS_PATH = path.join(__dirname, 'oliveyoung-picks.json');

function parseDelimitedLine(line, delimiter) {
  const cols = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      cols.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  cols.push(cur.trim());
  return cols;
}

export function importOliveYoungFeedCsv(csvText, catalog) {
  const lines = String(csvText || '')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    throw new Error('Feed CSV must contain a header row and at least 1 product row.');
  }

  const delimiter = lines[0].includes('\t') ? '\t' : ',';
  const headers = parseDelimitedLine(lines[0], delimiter).map((h) => h.toLowerCase());

  const findCol = (candidates) =>
    headers.findIndex((h) => candidates.some((c) => h === c || h.includes(c)));

  const nameCol = findCol(['product_name', 'title', 'name']);
  const brandCol = findCol(['brand', 'manufacturer']);
  const imgCol = findCol(['image_url', 'image', 'img_url', 'thumbnail']);
  const linkCol = findCol(['affiliate_url', 'tracking_url', 'deep_link', 'click_url', 'link', 'product_url']);
  const priceCol = findCol(['sale_price', 'price_usd', 'price']);

  if (nameCol < 0) {
    throw new Error(`Could not locate product name column in headers: ${headers.join(', ')}`);
  }

  const rows = lines.slice(1).map((line) => {
    const cols = parseDelimitedLine(line, delimiter);
    return {
      name: cols[nameCol] || '',
      brand: brandCol >= 0 ? cols[brandCol] || '' : '',
      imageUrl: imgCol >= 0 ? cols[imgCol] || '' : '',
      linkUrl: linkCol >= 0 ? cols[linkCol] || '' : '',
      priceRaw: priceCol >= 0 ? cols[priceCol] || '' : '',
    };
  });

  const allowedHosts = catalog.affiliateConfig?.allowedImageHosts || [];
  const report = [];

  for (const pick of catalog.picks) {
    const kws = (pick.feedMatchKeywords || []).map((k) => k.toLowerCase());
    if (kws.length === 0) continue;

    const match = rows.find((r) => {
      const hay = `${r.brand} ${r.name}`.toLowerCase();
      return kws.every((kw) => hay.includes(kw));
    });

    if (!match) {
      report.push({ id: pick.id, matched: false });
      continue;
    }

    const safeImg = validateOfficialImageUrl(match.imageUrl, allowedHosts);
    if (safeImg) pick.officialFeedImageUrl = safeImg;
    if (match.linkUrl && /^https:\/\//i.test(match.linkUrl)) {
      pick.customAffiliateUrl = match.linkUrl;
    }
    const parsedPrice = parseFloat(String(match.priceRaw).replace(/[^0-9.]/g, ''));
    if (Number.isFinite(parsedPrice) && parsedPrice > 0) {
      pick.priceUsd = Math.round(parsedPrice);
    }
    report.push({
      id: pick.id,
      matched: true,
      matchedName: match.name,
      imageImported: Boolean(safeImg),
      linkImported: Boolean(match.linkUrl),
    });
  }

  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const feedArg = process.argv[2];
  const dryRun = process.argv.includes('--dry-run');
  if (!feedArg) {
    console.error('Usage: node scripts/import-oliveyoung-feed.mjs <path-to-feed.csv> [--dry-run]');
    process.exit(1);
  }
  const csvText = fs.readFileSync(path.resolve(feedArg), 'utf8');
  const catalog = JSON.parse(fs.readFileSync(PICKS_PATH, 'utf8'));
  const report = importOliveYoungFeedCsv(csvText, catalog);
  console.log(JSON.stringify({ dryRun, matched: report.filter((r) => r.matched).length, total: report.length, report }, null, 2));
  if (!dryRun) {
    catalog.updatedAt = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(PICKS_PATH, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
    console.log('Updated oliveyoung-picks.json successfully. Re-run build-howto.mjs & assemble-unified.mjs to publish.');
  }
}
