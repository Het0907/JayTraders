import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ChevronRight, ImageOff } from 'lucide-react';
import API_ENDPOINTS, { API_TIMEOUT } from '../config/api';
import { Seo } from '../seo';
import { business, catalogPdf, findLine, telHref } from '../config/catalog';

/* ---------- Data ---------- */

const emptyCatalog = { category: null, products: [], loading: true, error: null };

// Products saved into the page when the site was built (see scripts/prerender.js). They show
// at once, even while the server is waking up, and are then replaced by the live list.
let savedCatalog = typeof window === 'undefined' ? null : {};
if (savedCatalog) {
  try {
    savedCatalog = JSON.parse(document.getElementById('catalog-data')?.textContent || '{}');
  } catch (error) {
    savedCatalog = {};
  }
}
const builtInCatalog = (slug) => {
  const saved = (savedCatalog || global.__CATALOG__ || {})[(slug || '').toLowerCase().trim()];
  return saved ? { ...saved, loading: false, error: null } : null;
};

// Loads a category and its products. Used by the category and product-type pages.
export function useCategoryProducts(categorySlug) {
  const line = findLine(categorySlug);
  const [state, setState] = useState(() => builtInCatalog(categorySlug) || emptyCatalog);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    const load = async () => {
      const builtIn = builtInCatalog(categorySlug);
      setState(builtIn || emptyCatalog);
      try {
        const catRes = await axios.get(API_ENDPOINTS.BASE_URL + '/api/categories', { timeout: API_TIMEOUT });
        const slug = (categorySlug || '').toLowerCase().trim();
        const category = (catRes.data || []).find((c) =>
          (c.slug || '').toLowerCase() === slug ||
          (c.name || '').toLowerCase().replace(/\s+/g, '-') === slug ||
          c._id === categorySlug
        );
        if (!category) {
          if (current) setState({ category: null, products: [], loading: false, error: null });
          return;
        }
        const prodRes = await axios.get(API_ENDPOINTS.PRODUCTS, {
          params: { category: category.slug || categorySlug },
          timeout: API_TIMEOUT,
        });
        if (current) setState({ category, products: prodRes.data || [], loading: false, error: null });
      } catch (err) {
        console.error('Error loading products:', err);
        if (current && !builtIn) setState({ category: null, products: [], loading: false, error: 'load' });
      }
    };
    load();
    return () => { current = false; };
  }, [categorySlug, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return {
    ...state,
    retry,
    name: state.category?.name || line?.name || '',
    description: state.category?.description || line?.description || '',
    image: line?.image,
    notFound: !state.loading && !state.error && !state.category && !line,
  };
}

export const quoteName = (product) => (product.brand ? product.brand + ' - ' : '') + (product.name || '');

export const formatPrice = (price) =>
  typeof price === 'number' && price > 0 ? '₹' + price.toLocaleString('en-IN') : 'On Request';

/* ---------- Page furniture ---------- */

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-white/80">
        {items.map((item, index) => (
          <li key={item.label + index} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight size="0.875rem" aria-hidden="true" />}
            {item.to
              ? <Link to={item.to} className="py-1 hover:text-white hover:underline">{item.label}</Link>
              : <span aria-current="page" className="py-1 text-white">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// cutout: the image is a transparent product picture to show whole, not a photo to fill the space.
export function PageHeader({ title, children, image, imageAlt, cutout, breadcrumbs }) {
  return (
    <section className="relative isolate overflow-hidden bg-maroon text-white">
      {image && (
        <div className="bore bore-page -z-10 hidden lg:block" aria-hidden="true">
          <img src={image} alt={imageAlt || title} className={cutout ? 'bore-cutout' : 'bg-white'} />
        </div>
      )}
      <div className="wrap flex flex-col justify-center py-10 sm:py-14 lg:min-h-[21.25rem]">
        <div className="lg:max-w-[56%]">
          {breadcrumbs && <div className="mb-5"><Breadcrumbs items={breadcrumbs} /></div>}
          <h1 className="display break-words text-[2.1rem] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          {children && <div className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function QuoteBand({ title, text, action, phone }) {
  return (
    <section className="bg-crimson text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-7 py-12 sm:py-16">
        <div className="max-w-2xl">
          <h2 className="h-section">{title}</h2>
          <p className="mt-3 text-lg text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn btn-white">{action}</Link>
          {phone && <a href={telHref(phone)} className="btn btn-line-white">{phone}</a>}
        </div>
      </div>
    </section>
  );
}

// "Back" and "enquire" links at the foot of catalogue pages.
export function PageFoot({ backTo, back, action }) {
  return (
    <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-mill pt-6">
      <Link to={backTo} className="text-link py-2">{back}</Link>
      {action && <Link to="/contact" className="text-link py-2">{action}</Link>}
    </div>
  );
}

export function ProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) {
    return (
      <div className={`grid place-items-center bg-fog text-steel ${className}`}>
        <span className="flex flex-col items-center gap-2 text-sm"><ImageOff size="1.625rem" aria-hidden="true" /> Photo on File</span>
      </div>
    );
  }
  return (
    <div className={`bg-white ${className}`}>
      <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-contain" />
    </div>
  );
}

/* ---------- Loading, empty and error states ---------- */

export function LoadingProducts({ text }) {
  return (
    <div>
      <p role="status" className="mb-6 text-steel">{text}</p>
      <div aria-hidden="true" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((n) => <div key={n} className="skeleton h-72" />)}
      </div>
    </div>
  );
}

export function Message({ title, children, actions }) {
  return (
    <div className="max-w-2xl rounded-lg bg-fog p-7 sm:p-10">
      <h2 className="display text-2xl sm:text-[1.75rem]">{title}</h2>
      <p className="mt-3 text-lg leading-relaxed text-steel">{children}</p>
      <div className="mt-7 flex flex-wrap gap-3">{actions}</div>
    </div>
  );
}

export function LoadError({ onRetry }) {
  return (
    <Message
      title="The product list did not load"
      actions={<>
        {onRetry && <button type="button" onClick={onRetry} className="btn btn-primary">Try again</button>}
        <a href={catalogPdf} className="btn btn-line">Open the brochure (PDF)</a>
      </>}
    >
      Check your connection and try again. You can also browse the brochure, or call us on{' '}
      <a href={telHref(business.phones[0])} className="text-link whitespace-nowrap">{business.phones[0]}</a>.
    </Message>
  );
}

export function NotFound({ title, text }) {
  return (
    <div className="wrap py-16 sm:py-24">
      <Seo title={title + ' | Jay Traders'} noindex />
      <Message title={title} actions={<Link to="/" className="btn btn-primary">Return to Catalog</Link>}>{text}</Message>
    </div>
  );
}
