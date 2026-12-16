import { copyFileSync, cpSync, readdirSync, unlinkSync } from 'node:fs';

const buildDir = new URL('../.site-build/', import.meta.url);
const siteDir = new URL('../', import.meta.url);
const buildAssets = new URL('site-assets/', buildDir);
const siteAssets = new URL('site-assets/', siteDir);
const nextAssets = new Set(readdirSync(buildAssets));

// Copy the new assets before switching the HTML entry point.
cpSync(buildAssets, siteAssets, { recursive: true });
copyFileSync(new URL('index.html', buildDir), new URL('index.html', siteDir));
for (const file of readdirSync(siteAssets)) {
  if (!nextAssets.has(file) && /^index-[\w-]+\.(css|js)$/.test(file)) {
    unlinkSync(new URL(file, siteAssets));
  }
}
