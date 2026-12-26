import { useCallback, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Check } from 'lucide-react';
import API_ENDPOINTS from './config/api';
import { quoteHref } from './config/catalog';
import { Seo } from './seo';
import { formatPrice, LoadError, LoadingProducts, NotFound, PageHeader, ProductImage, quoteName } from './components/ui';

const ProductDetail = () => {
  // The route in App.js is /product/:productId and holds the product slug.
  const { productId: slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const fetchProduct = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_ENDPOINTS.PRODUCTS}/${encodeURIComponent(slug)}`);
      setProduct(response.data);
      setSelectedVariant(response.data.variants?.[0] || null);
    } catch (err) {
      console.error('Error fetching product:', err);
      setError(err.response?.status === 404 ? 'missing' : 'load');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => { fetchProduct(); }, [fetchProduct]);

  if (loading) return <div className="wrap py-16"><LoadingProducts text="Loading Material Specifications..." /></div>;
  if (error === 'load') return <div className="wrap py-16"><LoadError onRetry={fetchProduct} /></div>;
  if (error || !product) return <NotFound title="Item Not Located" text="Product specification record is unavailable." />;

  const specifications = Object.entries(product.specifications || {});
  const quoteItem = quoteName(product) + (selectedVariant ? `, ${selectedVariant.size}, quantity ${quantity}` : '');
  const category = product.category?.slug && { label: product.category.name, to: '/category/' + product.category.slug };

  return (
    <div>
      <Seo
        title={`${quoteName(product)} | Jay Traders, Vadodara`}
        description={product.description || `${quoteName(product)} from Jay Traders, Makarpura GIDC, Vadodara.`}
        path={'/product/' + encodeURIComponent(slug)}
      />
      <PageHeader title={product.name} breadcrumbs={[{ label: 'Home', to: '/' }, ...(category ? [category] : []), { label: product.name }]}>
        {product.brand && <p>{product.brand}</p>}
      </PageHeader>

      <div className="wrap grid items-start gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <ProductImage src={product.image} alt={quoteName(product)} className="aspect-[4/3] rounded-lg border border-mill p-6" />
          <p className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-steel"><span>IBR & ISO Certified</span><span>Makarpura Facility</span></p>
        </div>

        <div>
          <p className="display text-3xl">{formatPrice(selectedVariant?.price)}</p>
          <p className="mt-1 text-steel">{product.inStock ? 'In stock Vadodara' : 'On order / lead time'}</p>
          {product.description && <p className="mt-5 text-lg leading-relaxed">{product.description}</p>}

          {product.variants?.length > 0 && (
            <fieldset className="mt-7">
              <legend className="mb-2 font-semibold">Available Sizing / Schedule</legend>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant?.size === variant.size;
                  return (
                    <button key={variant._id || variant.size} type="button" aria-pressed={active}
                      onClick={() => { setSelectedVariant(variant); setQuantity(1); }}
                      className={`min-h-[2.75rem] rounded border px-4 font-semibold transition-colors ${active ? 'border-crimson bg-crimson text-white' : 'border-mill hover:border-graphite'}`}>
                      {variant.size}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="mt-7 flex flex-wrap items-end gap-3">
            <label className="block">
              <span className="mb-2 block font-semibold">Quantity</span>
              <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))} className="field w-24" />
            </label>
            <Link to={quoteHref(quoteItem)} className="btn btn-primary">Request Site Quotation & Dispatch Schedule</Link>
          </div>

          {specifications.length > 0 && (
            <>
              <h2 className="display mt-11 text-xl">Technical Specifications</h2>
              <dl className="mt-3 divide-y divide-mill border-y border-mill">
                {specifications.map(([key, value]) => (
                  <div key={key} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3">
                    <dt className="text-steel first-letter:uppercase">{key}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {product.features?.length > 0 && (
            <>
              <h2 className="display mt-9 text-xl">Standard Compliance</h2>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex gap-2.5"><Check size="1.1875rem" className="mt-0.5 shrink-0 text-crimson" aria-hidden="true" />{feature}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
