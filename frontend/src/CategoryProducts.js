import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { quoteHref } from './config/catalog';
import { Seo } from './seo';
import { LoadError, LoadingProducts, Message, PageFoot, PageHeader, ProductImage, quoteName, useCategoryProducts } from './components/ui';

function ProductDialog({ product, categoryName, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="product-dialog-title"
      onClose={onClose}
      onClick={(event) => { if (event.target === ref.current) ref.current.close(); }}
      className="product-dialog m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-lg bg-white p-0 text-graphite"
    >
      <div className="relative grid max-h-[88dvh] overflow-y-auto md:grid-cols-2">
        <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded bg-white hover:bg-fog">
          <X size="1.375rem" />
        </button>
        <ProductImage src={product.image} alt={quoteName(product)} className="h-60 p-6 md:h-full md:min-h-[27.5rem] md:border-r md:border-mill" />
        <div className="flex flex-col p-6 sm:p-9">
          <h2 id="product-dialog-title" className="display pr-10 text-3xl">{product.brand || product.name}</h2>
          <p className="mt-2 text-lg text-steel">{[product.name, categoryName].filter(Boolean).join(', ')}</p>
          <p className="mt-2 text-steel">Batch tested. Makarpura stock.</p>
          {product.features?.length > 0 && (
            <>
              <h3 className="mt-7 font-semibold">Technical Attributes & Standards</h3>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex gap-2.5 leading-snug"><Check size="1.1875rem" className="mt-px shrink-0 text-crimson" aria-hidden="true" />{feature}</li>
                ))}
              </ul>
            </>
          )}
          {product.description && (
            <>
              <h3 className="mt-7 font-semibold">Application Notes</h3>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-steel">{product.description}</p>
            </>
          )}
          <div className="mt-auto pt-8">
            <Link to={quoteHref(quoteName(product))} className="btn btn-primary w-full">Request Official Quotation</Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function CategoryProducts() {
  const { categorySlug, subcategorySlug } = useParams();
  const productName = subcategorySlug || '';
  const { name, image, products: all, loading, error, retry } = useCategoryProducts(categorySlug);
  const [selected, setSelected] = useState(null);

  const products = all.filter((p) => (p.name || '').toLowerCase().trim() === productName.toLowerCase().trim());

  const path = '/category/' + categorySlug + '/' + encodeURIComponent(productName);
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];

  return (
    <div>
      <Seo
        title={`${productName} Supplier in Vadodara | Jay Traders`}
        description={`${productName}${brands.length ? ' from ' + brands.slice(0, 6).join(', ') : ''}. Specifications and quotations from Jay Traders, Makarpura GIDC, Vadodara, with dispatch across India.`}
        path={path}
        crumbs={[['Home', '/'], [name || 'Products', '/category/' + categorySlug], [productName, path]]}
        noindex={!loading && !error && products.length === 0}
      />
      <PageHeader
        title={productName}
        image={image}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: name || 'Category', to: '/category/' + categorySlug }, { label: productName }]}
      >
        {products.length > 0 && <p>Displaying {products.length} registered brand specifications</p>}
      </PageHeader>

      <section className="wrap min-h-[20rem] py-12 sm:py-16">
        {loading && <LoadingProducts text="Querying Inventory Specifications..." />}
        {error && <LoadError onRetry={retry} />}
        {!loading && !error && products.length === 0 && (
          <Message
            title="No Brands Currently Logged"
            actions={<Link to="/contact" className="btn btn-primary">Inquire With Sales Desk</Link>}
          >
            Direct inquiries for this item are still accepted via our sales desk.
          </Message>
        )}
        {products.length > 0 && (
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, index) => (
              <li key={product._id || index} className="flex flex-col overflow-hidden rounded-lg border border-mill">
                <ProductImage src={product.image} alt={quoteName(product)} className="h-52 border-b border-mill p-4" />
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="display text-xl">{product.brand || product.name}</h2>
                  {product.features?.length > 0 ? (
                    <ul className="mt-3 space-y-1.5 text-steel">
                      {product.features.slice(0, 3).map((feature, i) => <li key={i} className="line-clamp-2 leading-snug">{feature}</li>)}
                    </ul>
                  ) : product.description && <p className="mt-3 line-clamp-3 text-steel">{product.description}</p>}
                  <div className="mt-auto grid gap-2 pt-6">
                    <button type="button" onClick={() => setSelected(product)} aria-label={`View specifications for ${quoteName(product)}`} className="btn btn-line">View specifications</button>
                    <Link to={quoteHref(quoteName(product))} className="btn btn-primary">Request Quotation</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        <PageFoot backTo={'/category/' + categorySlug} back={`Back to ${name || 'category'}`} action="Request custom mill quantities" />
      </section>

      {selected && <ProductDialog product={selected} categoryName={name} onClose={() => setSelected(null)} />}
    </div>
  );
}
