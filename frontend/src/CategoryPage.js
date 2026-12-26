import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from './seo';
import { LoadError, LoadingProducts, Message, NotFound, PageHeader, PageFoot, ProductImage, useCategoryProducts } from './components/ui';

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const { name, description, image, products, loading, error, notFound, retry } = useCategoryProducts(categorySlug);

  // One entry per product name; each can hold several brands.
  const types = useMemo(() => {
    const grouped = new Map();
    products.forEach((product) => {
      const key = product.name || 'Uncategorized';
      const entry = grouped.get(key) || { name: key, image: '', brands: [] };
      if (!entry.image && product.image) entry.image = product.image;
      if (product.brand && !entry.brands.includes(product.brand)) entry.brands.push(product.brand);
      grouped.set(key, entry);
    });
    return [...grouped.values()];
  }, [products]);

  if (notFound) return <NotFound title="Category Not Located" text="Requested material category is unavailable in catalog." />;

  return (
    <div>
      <Seo
        title={`${name || 'Products'} Supplier in Vadodara | Jay Traders`}
        description={`${description} Supplied by Jay Traders, Makarpura GIDC, Vadodara, with dispatch across India.`.trim()}
        path={'/category/' + categorySlug}
        crumbs={[['Home', '/'], [name || 'Products', '/category/' + categorySlug]]}
      />
      <PageHeader title={name || 'Products'} image={image} breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Catalog' }, { label: name || 'Products' }]}>
        {description && <p>{description}</p>}
      </PageHeader>

      <section className="wrap min-h-[20rem] py-12 sm:py-16">
        {loading && <LoadingProducts text="Accessing Material Database..." />}
        {error && <LoadError onRetry={retry} />}
        {!loading && !error && types.length === 0 && (
          <Message
            title="No Subcategories In Stock"
            actions={<Link to="/contact" className="btn btn-primary">Request Custom Quote</Link>}
          >
            Please check back shortly or request a custom quotation directly from our sales team.
          </Message>
        )}
        {types.length > 0 && (
          <>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <h2 className="h-section">Available Product Types ({types.length})</h2>
              <p className="text-steel">Select item for specifications</p>
            </div>
            <ul className="mt-8 grid gap-x-7 gap-y-10 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {types.map((type) => (
                <li key={type.name}>
                  <Link to={'/category/' + categorySlug + '/' + encodeURIComponent(type.name)} className="group block">
                    <ProductImage src={type.image} alt={type.name} className="aspect-[4/3] rounded-lg border border-mill p-4 group-hover:border-graphite" />
                    <h3 className="mt-4 text-xl font-semibold leading-snug group-hover:text-crimson group-hover:underline group-hover:underline-offset-4">{type.name}</h3>
                    {type.brands.length > 0 && <p className="mt-1 text-steel">{type.brands.join(', ')}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <PageFoot backTo="/" back="Back to homepage" action="Need custom sizes? Inquire here" />
      </section>

    </div>
  );
}
