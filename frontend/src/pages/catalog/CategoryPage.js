import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Layers } from 'lucide-react';
import axios from 'axios';
import API_ENDPOINTS from '../../config/api';
import { productLines } from '../../config/catalog';
import { CatalogHeading, CatalogStatus, quoteUrl } from './CatalogUI';

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const line = productLines.find(item => item.slug === categorySlug);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setResult(null);

    async function fetchCategory() {
      try {
        const { data: categories } = await axios.get(API_ENDPOINTS.BASE_URL + '/api/categories', { signal });
        const match = categories.find(category => (
          category._id === categorySlug ||
          category.slug?.toLowerCase() === categorySlug.toLowerCase() ||
          category.name?.toLowerCase().replace(/\s+/g, '-') === categorySlug.toLowerCase()
        ));
        if (!match) {
          if (!signal.aborted) setResult({ items: [] });
          return;
        }

        const { data: products } = await axios.get(API_ENDPOINTS.PRODUCTS, {
          params: { category: match.slug || categorySlug }, signal,
        });
        const items = [...new Set(products.map(product => product.name).filter(Boolean))];
        if (!signal.aborted) setResult({ category: match, items });
      } catch {
        if (!signal.aborted) setResult({ items: [], unavailable: true });
      }
    }

    fetchCategory();
    return () => controller.abort();
  }, [categorySlug]);

  const title = line?.name || result?.category?.name || 'Product Catalog';
  const description = result?.category?.description || line?.description;

  return (
    <>
      <CatalogHeading title={title} description={description} image={line?.image} />
      <section className="site-container catalog-content" aria-label="Products by type">
        {result?.items.length > 0 ? (
          <div className="catalog-grid">
            {result.items.map(name => (
              <Link className="catalog-type" key={name} to={'/category/' + categorySlug + '/' + encodeURIComponent(name)}>
                <span className="service-icon"><Layers size={21} aria-hidden="true" /></span>
                <h2>{name}</h2>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        ) : (
          <CatalogStatus
            loading={!result} title={result?.unavailable ? 'The catalog is temporarily unavailable' : 'Ask us about available products'}
            message="Request current stock, specifications, and pricing from our sales team."
            quoteTo={quoteUrl(line?.name || result?.category?.name)} showCatalog
          />
        )}
      </section>
    </>
  );
}
