// Runs after "react-scripts build". Turns the main pages into ready-made HTML so that
// search engines see real content, and writes sitemap.xml and robots.txt.
//
// Site address: set REACT_APP_SITE_URL (for example https://yourdomain.com) in your
// hosting settings. On Vercel, the project's production domain is used if it is not set.
process.env.NODE_ENV = 'production';
process.env.BABEL_ENV = 'production';

const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const build = path.resolve(root, process.env.BUILD_PATH || 'build');

try { require('dotenv').config({ path: path.join(root, '.env') }); } catch (error) { /* optional */ }

const configured = process.env.REACT_APP_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '';
const site = configured && (/^https?:\/\//.test(configured) ? configured : 'https://' + configured).trim().replace(/\/+$/, '');

// Let Node read the React source files.
const babel = require('@babel/core');
const src = path.join(root, 'src') + path.sep;
const loadJs = require.extensions['.js'];
require.extensions['.js'] = (module, file) => {
  if (!file.startsWith(src)) return loadJs(module, file);
  const { code } = babel.transformFileSync(file, {
    babelrc: false, configFile: false,
    presets: [[require.resolve('babel-preset-react-app'), { runtime: 'automatic' }]],
    plugins: [require.resolve('@babel/plugin-transform-modules-commonjs')],
  });
  return module._compile(code, file);
};
['.css', '.svg', '.png', '.webp'].forEach((type) => { require.extensions[type] = () => {}; });

const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const safeJson = (text) => text.replace(/</g, '\\u003c');

const toHtml = ([tag, attributes, text]) => {
  const list = Object.entries(attributes).map(([name, value]) => ` ${name}="${escapeHtml(value)}"`).join('');
  if (tag === 'meta' || tag === 'link') return `<${tag}${list} data-seo="">`;
  return `<${tag}${list} data-seo="">${tag === 'script' ? safeJson(text) : escapeHtml(text)}</${tag}>`;
};

// Current products, so category pages show them at once. The build still works without them.
async function loadCatalog(apiUrl) {
  const get = async (route) => {
    const response = await fetch(apiUrl + route, { signal: AbortSignal.timeout(90000) });
    if (!response.ok) throw new Error(route + ' answered ' + response.status);
    return response.json();
  };
  try {
    const categories = await get('/api/categories');
    const catalog = {};
    for (const category of categories) {
      if (!category.slug) continue;
      const products = await get('/api/products?category=' + encodeURIComponent(category.slug));
      catalog[category.slug.toLowerCase()] = {
        category: { _id: category._id, name: category.name, slug: category.slug, description: category.description },
        products: products.map(({ _id, name, brand, image, features, description }) => ({
          _id, name, brand, features, description,
          image: String(image || '').startsWith('data:') ? '' : image, // embedded photos load later
        })),
      };
    }
    return catalog;
  } catch (error) {
    console.warn('Prerender: products were not available (' + error.message + '). Pages were built without them.');
    return {};
  }
}

async function main() {
  const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
  // Pages that are not ready-made (for example a brand-new product) start from this file.
  fs.writeFileSync(path.join(build, 'app.html'), template);

  const React = require('react');
  const { renderToString } = require('react-dom/server');
  const { StaticRouter } = require('react-router-dom/server');
  const { AppRoutes } = require('../src/App.js');
  const { headTags } = require('../src/seo.js');
  const { productLines } = require('../src/config/catalog.js');
  const { API_ENDPOINTS } = require('../src/config/api.js');

  const catalog = await loadCatalog(API_ENDPOINTS.BASE_URL);

  const pages = [{ url: '/' }, { url: '/about' }, { url: '/contact' }];
  productLines.forEach(({ slug }) => {
    pages.push({ url: '/category/' + slug, slug });
    const names = new Set((catalog[slug]?.products || []).map((product) => product.name).filter(Boolean));
    names.forEach((name) => {
      if (/[\\/:*?"<>|%#]/.test(name) || /^\.|[. ]$/.test(name)) return; // not usable as a folder name
      pages.push({ url: `/category/${slug}/${encodeURIComponent(name)}`, folder: `/category/${slug}/${name}`, slug });
    });
  });

  for (const page of pages) {
    const data = page.slug && catalog[page.slug] ? { [page.slug]: catalog[page.slug] } : {};
    globalThis.__CATALOG__ = data;
    globalThis.__PAGE_SEO__ = null;
    const body = renderToString(React.createElement(StaticRouter, { location: page.url }, React.createElement(AppRoutes)));
    const tags = headTags(globalThis.__PAGE_SEO__, site || '').filter(([tag, attributes]) =>
      // These need a full address, so they are left out until the domain is known.
      site || !(attributes.rel === 'canonical' || tag === 'script' || /^og:(url|image)$/.test(attributes.property || '')));
    const html = template
      .replace(/<title>.*?<\/title>/s, '')
      .replace(/<meta\s+name="description"[^>]*>/s, '')
      .replace('</head>', () => (site ? `<meta name="site-url" content="${escapeHtml(site)}">` : '') + tags.map(toHtml).join('') + '</head>')
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>` +
        (Object.keys(data).length ? `<script id="catalog-data" type="application/json">${safeJson(JSON.stringify(data))}</script>` : ''));
    const folder = path.join(build, page.folder || page.url);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'index.html'), html);
  }

  if (site) {
    fs.writeFileSync(path.join(build, 'app.html'), template.replace('</head>', () => `<meta name="site-url" content="${escapeHtml(site)}"></head>`));
    fs.writeFileSync(path.join(build, 'sitemap.xml'),
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      pages.map(({ url }) => `  <url><loc>${escapeHtml(site + url)}</loc></url>`).join('\n') + '\n</urlset>\n');
    fs.appendFileSync(path.join(build, 'robots.txt'), `\nSitemap: ${site}/sitemap.xml\n`);
  } else {
    console.warn('Prerender: REACT_APP_SITE_URL is not set, so sitemap.xml was not created.');
  }
  console.log(`Prerender: ${pages.length} pages ready${site ? ' for ' + site : ''}.`);
  process.exit(0);
}

main().catch((error) => {
  console.error('Prerender failed:', error);
  process.exit(1);
});
