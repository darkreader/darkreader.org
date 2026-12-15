// @ts-check

const fs = require('fs-extra');
const path = require('path');

const ORIGIN = 'https://darkreader.org';
const ROOT = 'www';

// Pages that should not appear in the sitemap (non-indexable / utility files).
const EXCLUDE = [
    '404.html',
    'google0bc0512efe2cabd6.html', // Search Console verification file
];
const EXCLUDE_DIRS = [
    'test', // local testing pages
];

/**
 * Recursively collect every .html file under `dir`, returned as paths
 * relative to the www root using forward slashes.
 * @param {string} dir
 * @param {string} base
 * @returns {Promise<string[]>}
 */
async function collectPages(dir, base) {
    const entries = await fs.readdir(dir, {withFileTypes: true});
    const pages = [];
    for (const entry of entries) {
        const rel = base ? `${base}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
            if (EXCLUDE_DIRS.includes(entry.name)) {
                continue;
            }
            pages.push(...await collectPages(path.join(dir, entry.name), rel));
        } else if (entry.name.endsWith('.html') && !EXCLUDE.includes(rel)) {
            pages.push(rel);
        }
    }
    return pages;
}

/**
 * Convert a www-relative file path into a canonical site URL.
 * `index.html` → directory URL with a trailing slash; everything else keeps its name.
 * @param {string} relativePath
 * @returns {string}
 */
function toURL(relativePath) {
    let urlPath = relativePath;
    if (urlPath === 'index.html') {
        urlPath = '';
    } else if (urlPath.endsWith('/index.html')) {
        urlPath = urlPath.slice(0, -'index.html'.length);
    }
    return `${ORIGIN}/${urlPath}`;
}

async function writeSitemap() {
    const pages = await collectPages(ROOT, '');
    const urls = pages.map(toURL).sort();

    const body = urls
        .map((url) => `    <url>\n        <loc>${url}</loc>\n    </url>`)
        .join('\n');
    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        body,
        '</urlset>',
        '',
    ].join('\n');

    await fs.outputFile(`${ROOT}/sitemap.xml`, xml, {encoding: 'utf8'});
    console.info('\x1b[32m', `Sitemap done (${urls.length} URLs)`, '\x1b[0m');
}

writeSitemap().catch((err) => console.error('\x1b[31m', err, '\x1b[0m'));
