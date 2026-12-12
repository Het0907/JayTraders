import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PackageOpen } from 'lucide-react';
import API_ENDPOINTS from '../../config/api';
import { catalogPdf } from '../../config/catalog';

export function CatalogHeading({ title, description, parents = [], image }) {
  return (
    <header className="catalog-heading">
      <div className={'site-container' + (image ? ' catalog-heading-grid' : '')}>
        <div>
          <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
            <Link to="/home#product-lines">Products</Link>
            {parents.map(({ label, to }) => (
              <span key={to}><ChevronRight size={15} aria-hidden="true" /><Link to={to}>{label}</Link></span>
            ))}
            <span><ChevronRight size={15} aria-hidden="true" /><span aria-current="page">{title}</span></span>
          </nav>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {image && <img className="catalog-heading-image" src={image} alt="" />}
      </div>
    </header>
  );
}

export function CatalogStatus({ loading, title, message, quoteTo = '/contact', showCatalog = false }) {
  if (loading) {
    return (
      <div className="catalog-status" role="status">
        <span className="catalog-spinner" aria-hidden="true" /> Loading catalog…
      </div>
    );
  }

  return (
    <div className="catalog-status catalog-empty">
      <PackageOpen size={32} aria-hidden="true" />
      <h2>{title}</h2>
      <p>{message}</p>
      <div className="catalog-actions">
        <Link to={quoteTo} className="button button-primary">Request a Quote</Link>
        {showCatalog && <a className="button button-outline" href={catalogPdf} download>Download Catalog</a>}
      </div>
    </div>
  );
}

export function CatalogImage({ image, label }) {
  const [failedImage, setFailedImage] = useState(null);
  const source = image?.startsWith('/uploads/') ? API_ENDPOINTS.BASE_URL + image : image;
  return (
    <div className="catalog-media">
      {source && source !== failedImage
        ? <img src={source} alt={label} loading="lazy" onError={() => setFailedImage(source)} />
        : <PackageOpen size={42} aria-hidden="true" />}
    </div>
  );
}

export function quoteUrl(...parts) {
  return '/contact?product=' + encodeURIComponent(parts.filter(Boolean).join(' - '));
}
