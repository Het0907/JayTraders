import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import API_ENDPOINTS from '../../config/api';
import { CatalogHeading, CatalogImage, CatalogStatus, quoteUrl } from './CatalogUI';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setLoading(true);
    setProduct(null);

    async function fetchProduct() {
      try {
        const { data } = await axios.get(API_ENDPOINTS.PRODUCTS + '/' + encodeURIComponent(slug), { signal });
        if (signal.aborted) return;
        setProduct(data);
        setSelectedVariant(data.variants?.[0] ?? null);
      } catch {
        if (!signal.aborted) setProduct(null);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [slug]);

  if (!product) {
    return (
      <div className="site-container catalog-content">
        <CatalogStatus loading={loading} title="Product details unavailable"
          message="Contact our team for specifications, stock, and pricing." showCatalog />
      </div>
    );
  }

  const price = selectedVariant?.price;
  const available = selectedVariant?.stock == null ? product.inStock : selectedVariant.stock > 0;
  const specs = Object.entries(product.specifications || {});

  return (
    <>
      <CatalogHeading title={product.name} description={product.brand} />
      <div className="site-container catalog-content product-detail-grid">
        <div className="catalog-card"><CatalogImage image={product.image} label={product.name} /></div>
        <section className="catalog-card catalog-panel">
          <h2>Product Details</h2>
          {product.description && <p>{product.description}</p>}
          <div className="catalog-rate">
            <div><span>Indicative rate</span><strong>{price > 0 ? '₹' + price.toLocaleString('en-IN') : 'Price on request'}</strong></div>
            <span className={'stock-label' + (available ? ' in-stock' : '')}>{available ? 'In stock' : 'Check availability'}</span>
          </div>
          {product.variants?.length > 0 && (
            <fieldset className="catalog-sizes">
              <legend>Available sizes</legend>
              {product.variants.map((variant, index) => (
                <button key={variant._id || index} type="button" aria-pressed={variant === selectedVariant} onClick={() => setSelectedVariant(variant)}>
                  {variant.size}
                </button>
              ))}
            </fieldset>
          )}
          <div className="catalog-actions">
            <Link className="button button-primary" to={quoteUrl(product.brand, product.name, selectedVariant?.size)}>
              Request a Product Quote
            </Link>
          </div>
          {specs.length > 0 && (
            <section className="catalog-specs">
              <h3>Specifications</h3>
              <dl>{specs.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
            </section>
          )}
          {product.features?.length > 0 && (
            <section className="catalog-specs">
              <h3>Features</h3>
              <ul>{product.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul>
            </section>
          )}
        </section>
      </div>
    </>
  );
}
