import { useEffect } from 'react';
import { business } from './config/catalog';

// Search and sharing details for each page. The same data is used twice:
// in the browser (below) and by scripts/prerender.js when the site is built.

export const siteName = 'Jay Traders';
const defaultImage = '/images/share-jay-traders.jpg';

const businessSchema = (site) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': site + '/#business',
  name: siteName,
  url: site + '/',
  logo: site + '/images/icon-512.png',
  image: site + defaultImage,
  email: business.email,
  telephone: business.phones[0],
  foundingDate: '2008',
  areaServed: 'IN',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '303/1/2 Makarpura GIDC, Near BSNL Telephone Exchange',
    addressLocality: 'Vadodara',
    addressRegion: 'Gujarat',
    postalCode: '390010',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
});

const breadcrumbSchema = (site, crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(([name, path], index) => ({
    '@type': 'ListItem', position: index + 1, name, item: site + path,
  })),
});

// Google shows about 150 characters, so longer descriptions end at a whole word.
const shorten = (text) => {
  const line = (text || '').replace(/\s+/g, ' ').trim();
  return line.length <= 150 ? line : line.slice(0, 148).replace(/[\s,.;:]+\S*$/, '') + '…';
};

// title is what the browser tab shows; shareTitle (optional) is a longer one for WhatsApp and
// other shared links.
// Returns the tags for one page as [tag name, attributes, text].
export function headTags({ title, shareTitle, description: fullDescription, path, crumbs, showBusiness, noindex }, site) {
  const description = shorten(fullDescription);
  const tags = [['title', {}, title]];
  if (description) tags.push(['meta', { name: 'description', content: description }]);
  if (noindex) return [...tags, ['meta', { name: 'robots', content: 'noindex' }]];
  const url = site + path;
  tags.push(
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:locale', content: 'en_IN' }],
    ['meta', { property: 'og:title', content: shareTitle || title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: site + defaultImage }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  );
  const schemas = [];
  if (showBusiness) schemas.push(businessSchema(site));
  if (crumbs) schemas.push(breadcrumbSchema(site, crumbs));
  schemas.forEach((schema) => tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema)]));
  return tags;
}

export function Seo(props) {
  // While the site is being built there is no browser: hand the details to the build script.
  if (typeof window === 'undefined') global.__PAGE_SEO__ = props;

  const key = JSON.stringify(props);
  useEffect(() => {
    const site = document.querySelector('meta[name="site-url"]')?.content || window.location.origin;
    document.head.querySelectorAll('[data-seo], title, meta[name="description"]').forEach((node) => node.remove());
    headTags(JSON.parse(key), site).forEach(([tag, attributes, text]) => {
      const node = document.createElement(tag);
      Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
      if (text) node.textContent = text;
      node.setAttribute('data-seo', '');
      document.head.appendChild(node);
    });
  }, [key]);

  return null;
}
