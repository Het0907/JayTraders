import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { X } from 'lucide-react';
import axios from 'axios';
import API_ENDPOINTS from '../../config/api';
import { productLines } from '../../config/catalog';
import { CatalogHeading, CatalogImage, CatalogStatus, quoteUrl } from './CatalogUI';

function ProductSummary({ product, onClose }) {
  const dialogRef = useRef(null);
  const name = [product.brand, product.name].filter(Boolean).join(' · ');

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef} className="catalog-dialog" aria-labelledby="spec-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <article className="catalog-modal">
        <button type="button" className="dialog-close" aria-label="Close product details" onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
        <CatalogImage image={product.image} label={name} />
        <div className="catalog-panel">
          <h2 id="spec-title">{name}</h2>
          {product.description && <p>{product.description}</p>}
          {product.features?.length > 0 && (
            <section className="catalog-specs">
              <h3>Features</h3>
              <ul>{product.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul>
            </section>
          )}
          <div className="catalog-actions">
            <Link className="button button-primary" to={quoteUrl(product.brand, product.name)}>Request a Quote</Link>
            {product.slug && <Link className="button button-outline" to={'/product/' + encodeURIComponent(product.slug)}>Sizes &amp; Specifications</Link>}
          </div>
        </div>
      </article>
    </dialog>
  );
}

export default function CategoryProducts() {
  const { categorySlug, subcategorySlug } = useParams();
  const category = productLines.find(line => line.slug === categorySlug);
  const [result, setResult] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setResult(null);
    setSelectedProduct(null);

    async function fetchProducts() {
      try {
        const { data: categories } = await axios.get(API_ENDPOINTS.BASE_URL + '/api/categories', { signal });
        const match = categories.find(item => (
          item._id === categorySlug ||
          item.slug?.toLowerCase() === categorySlug.toLowerCase() ||
          item.name?.toLowerCase().replace(/\s+/g, '-') === categorySlug.toLowerCase()
        ));

        const { data: products } = await axios.get(API_ENDPOINTS.PRODUCTS, {
          params: { category: match?.slug || categorySlug }, signal,
        });
        const items = products.filter(product => product.name?.trim().toLowerCase() === subcategorySlug.trim().toLowerCase());
        if (!signal.aborted) setResult({ category: match, items });
      } catch {
        if (!signal.aborted) setResult({ items: [], unavailable: true });
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, [categorySlug, subcategorySlug]);

  const parent = { label: category?.name || result?.category?.name || 'Category', to: '/category/' + categorySlug };

  return (
    <>
      <CatalogHeading title={subcategorySlug} parents={[parent]} />
      <section className="site-container catalog-content" aria-label="Matching products">
        {result?.items.length > 0 ? (
          <div className="catalog-grid">
            {result.items.map((product, index) => (
              <article className="catalog-card" key={product._id || index}>
                <CatalogImage image={product.image} label={product.brand || product.name} />
                <div className="catalog-panel">
                  <h2>{product.brand || product.name}</h2>
                  {product.description && <p className="line-clamp-3">{product.description}</p>}
                  <div className="catalog-actions">
                    <button className="button button-outline" onClick={() => setSelectedProduct(product)}>View Details</button>
                    <Link className="button button-primary" to={quoteUrl(product.brand, product.name)}>Request a Quote</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <CatalogStatus loading={!result} title={result?.unavailable ? 'We couldn’t load these products' : 'Ask about this product'}
            message="Our sales team can help with available options and technical details."
            quoteTo={quoteUrl(subcategorySlug)} showCatalog />
        )}
      </section>
      {selectedProduct && <ProductSummary product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </>
  );
}
