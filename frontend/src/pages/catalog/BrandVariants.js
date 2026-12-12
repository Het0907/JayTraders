import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import API_ENDPOINTS from '../../config/api';
import { productLines } from '../../config/catalog';
import { CatalogHeading, CatalogStatus, quoteUrl } from './CatalogUI';

export default function BrandVariants() {
  const { categorySlug, subcategorySlug, brandSlug } = useParams();
  const [result, setResult] = useState(null);
  const category = productLines.find(line => line.slug === categorySlug);
  const parents = [
    { label: category?.name || 'Category', to: '/category/' + categorySlug },
    { label: subcategorySlug, to: '/category/' + categorySlug + '/' + encodeURIComponent(subcategorySlug) },
  ];

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setResult(null);
    axios.get(API_ENDPOINTS.PRODUCTS, { params: { category: subcategorySlug, brand: brandSlug }, signal })
      .then(({ data }) => { if (!signal.aborted) setResult({ products: data }); })
      .catch(() => { if (!signal.aborted) setResult({ products: [], unavailable: true }); });
    return () => controller.abort();
  }, [subcategorySlug, brandSlug]);

  return (
    <>
      <CatalogHeading title={result?.products[0]?.brand || brandSlug.replace(/-/g, ' ')} parents={parents} />
      <div className="site-container catalog-content brand-products">
        {result?.products.length > 0 ? result.products.map((product, index) => (
          <article className="catalog-card catalog-panel" key={product._id || index}>
            <div className="catalog-product-heading">
              <div><h2>{product.name}</h2>{product.description && <p>{product.description}</p>}</div>
              <Link className="button button-primary" to={quoteUrl(product.brand, product.name)}>Request Bulk Quote</Link>
            </div>
            {product.variants?.length > 0 && (
              <dl className="variant-rates">
                {product.variants.map((variant, variantIndex) => (
                  <div key={variant._id || variantIndex}>
                    <dt>{variant.size}</dt>
                    <dd>{variant.price > 0 ? '₹' + variant.price.toLocaleString('en-IN') : 'On request'}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        )) : (
          <CatalogStatus loading={!result} title={result?.unavailable ? 'We couldn’t load this brand' : 'No sizes listed'}
            message="Contact us for available sizes and options." quoteTo={quoteUrl(brandSlug, subcategorySlug)} />
        )}
      </div>
    </>
  );
}
