import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import API_ENDPOINTS from '../config/api';
import { findLine, quoteHref } from '../config/catalog';
import { Seo } from '../seo';
import { formatPrice, LoadError, LoadingProducts, Message, PageFoot, PageHeader, quoteName } from './ui';

const readable = (slug) => (slug || '').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

export default function BrandVariants() {
  const { categorySlug, subcategorySlug, brandSlug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [quantities, setQuantities] = useState({});

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await axios.get(API_ENDPOINTS.PRODUCTS, { params: { category: subcategorySlug, brand: brandSlug } });
      setProducts(response.data || []);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [subcategorySlug, brandSlug]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const setQuantity = (key, value) => setQuantities((prev) => ({ ...prev, [key]: Math.max(1, Math.min(100, value)) }));

  const categoryName = findLine(categorySlug)?.name || readable(categorySlug);

  return (
    <div>
      <Seo
        title={`${readable(brandSlug)} ${readable(subcategorySlug)} | Jay Traders, Vadodara`}
        description={`${readable(brandSlug)} ${readable(subcategorySlug)} sizes and quotations from Jay Traders, Makarpura GIDC, Vadodara.`}
        path={['/category', categorySlug, subcategorySlug, brandSlug].map((part, i) => (i ? encodeURIComponent(part) : part)).join('/')}
        noindex={!loading && !error && products.length === 0}
      />
      <PageHeader
        title={readable(brandSlug)}
        image={findLine(categorySlug)?.image}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: categoryName, to: `/category/${categorySlug}` },
          { label: readable(subcategorySlug), to: `/category/${categorySlug}/${encodeURIComponent(subcategorySlug)}` },
          { label: readable(brandSlug) },
        ]}
      >
        <p>Select sizing options, verify tolerances, and add quantities for direct quotation</p>
      </PageHeader>

      <section className="wrap min-h-[20rem] space-y-14 py-12 sm:py-16">
        {loading && <LoadingProducts text="Retrieving Sizing & Variant Specs..." />}
        {error && <LoadError onRetry={fetchProducts} />}
        {!loading && !error && products.length === 0 && (
          <Message title="No Brands Currently Logged" actions={<Link to="/contact" className="btn btn-primary">Inquire With Sales Desk</Link>}>
            Direct inquiries for this item are still accepted via our sales desk.
          </Message>
        )}
        {products.map((product) => (
          <article key={product._id}>
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-2xl">
                <h2 className="h-section">{product.name}</h2>
                {product.description && <p className="mt-3 text-lg leading-relaxed text-steel">{product.description}</p>}
              </div>
              <Link to={quoteHref(quoteName(product))} className="btn btn-primary">Request Bulk BOQ</Link>
            </div>
            <ul className="mt-6 divide-y divide-mill border-y border-mill">
              {(product.variants || []).map((variant) => {
                const key = `${product._id}-${variant._id}`;
                const quantity = quantities[key] || 1;
                return (
                  <li key={variant._id || variant.size} className="flex flex-wrap items-center gap-x-8 gap-y-3 py-4">
                    <span className="min-w-[7rem] flex-1 text-xl font-semibold">{variant.size}</span>
                    <span className="min-w-[8rem] text-lg tabular-nums">{formatPrice(variant.price)}</span>
                    <span className="flex items-center rounded border border-[#87929A]">
                      <button type="button" aria-label={`Fewer of ${variant.size}`} onClick={() => setQuantity(key, quantity - 1)} className="grid h-11 w-11 place-items-center hover:bg-fog"><Minus size="1rem" /></button>
                      <span aria-live="polite" className="w-9 text-center font-semibold tabular-nums">{quantity}</span>
                      <button type="button" aria-label={`More of ${variant.size}`} onClick={() => setQuantity(key, quantity + 1)} className="grid h-11 w-11 place-items-center hover:bg-fog"><Plus size="1rem" /></button>
                    </span>
                    <Link to={quoteHref(`${quoteName(product)}, ${variant.size}, quantity ${quantity}`)} aria-label={`Request quotation for ${variant.size}`} className="btn btn-line">Request Quotation</Link>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
        <PageFoot backTo={`/category/${categorySlug}/${encodeURIComponent(subcategorySlug)}`} back={`Back to ${readable(subcategorySlug)}`} />
      </section>
    </div>
  );
}
