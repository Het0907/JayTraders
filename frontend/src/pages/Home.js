import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, FileCheck2, MapPin, Truck } from 'lucide-react';
import { catalogPdf, productLines } from '../config/catalog';

const serviceDetails = [
  { icon: FileCheck2, title: 'IBR-certified options', detail: 'Ask about test certificates' },
  { icon: MapPin, title: 'Based in Vadodara', detail: 'Makarpura GIDC, Gujarat' },
  { icon: Truck, title: 'Shipping across India', detail: 'Bulk and project enquiries' },
];

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <img className="hero-photo" src="/images/industrial-hero.webp" alt="" fetchpriority="high" />
        <div className="site-container hero-inner">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">Industrial supplier · Vadodara</p>
            <h1 id="home-title">Industrial materials<br className="hero-break" /> for demanding <span>work.</span></h1>
            <p className="hero-description">Source pipes, IBR fittings, valves, engineering hardware, and pharmaceutical packaging from Jay Traders.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/home#product-lines">Explore Products</Link>
              <Link className="button button-ghost" to="/contact">Request a Quote</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="service-bar">
        <div className="site-container service-grid">
          {serviceDetails.map(({ icon: Icon, title, detail }) => (
            <div className="service-item" key={title}>
              <span className="service-icon"><Icon size={22} aria-hidden="true" /></span>
              <div><strong>{title}</strong><span>{detail}</span></div>
            </div>
          ))}
        </div>
      </div>

      <section className="site-container section-space product-section" id="product-lines" aria-labelledby="product-title">
        <div className="section-heading">
          <div>
            <h2 id="product-title">Explore Our Product Lines</h2>
            <p>Find the right materials for your plant, workshop, or project.</p>
          </div>
          <a className="button button-outline" href={catalogPdf} download>
            <Download size={17} aria-hidden="true" /> Download Catalog
          </a>
        </div>
        <div className="product-grid">
          {productLines.map(line => (
            <Link to={'/category/' + line.slug} className="product-tile" key={line.slug}>
              <div className="product-tile-image"><img src={line.image} alt="" loading="lazy" /></div>
              <div className="product-tile-content">
                <div><h3>{line.name}</h3><p>{line.description}</p></div>
                <span className="product-tile-icon"><ArrowUpRight size={20} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="quote-band">
        <div className="site-container quote-band-inner">
          <div>
            <h2>Have a material list?</h2>
            <p>Send your sizes, grades, and quantities for pricing and availability.</p>
          </div>
          <Link className="button button-primary" to="/contact">Request a Quote</Link>
        </div>
      </section>
    </div>
  );
}
