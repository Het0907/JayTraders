import { Link } from 'react-router-dom';
import { FileCheck2, Headphones, Truck } from 'lucide-react';

const services = [
  { icon: FileCheck2, title: 'Documentation', description: 'Ask about IBR certificates, batch test reports, and heat numbers when requesting your quote.' },
  { icon: Truck, title: 'Dispatch across India', description: 'Share your delivery location and quantities so our team can confirm dispatch options.' },
  { icon: Headphones, title: 'Product guidance', description: 'Our team can help identify suitable materials from your specifications or bill of quantities.' },
];

export default function About() {
  return (
    <>
      <section className="inner-hero">
        <div className="site-container about-hero-grid">
          <div>
            <p className="eyebrow">About Jay Traders</p>
            <h1>Industrial supply from Vadodara.</h1>
            <p>Based in Makarpura GIDC since 2008, we supply pipes, fittings, valves, engineering hardware, and pharmaceutical packaging to businesses across India.</p>
          </div>
          <img src="/images/industrial-supply.webp" alt="Industrial pipes, valves, and workshop supplies" width="1200" height="427" />
        </div>
      </section>
      <section className="site-container section-space about-grid" aria-labelledby="about-service">
        <div className="about-copy">
          <h2 id="about-service">Support for your next order</h2>
          <p>From plant maintenance to project procurement, our catalog covers industrial pipes and boiler fittings, flow-control valves, welding consumables, abrasives, tools, and aluminium packaging.</p>
          <p>Send us your material grade, sizes, quantities, and delivery location. We’ll confirm what’s available and share pricing, documentation, and dispatch details for your requirements.</p>
        </div>
        <ul className="about-list">
          {services.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon size={22} aria-hidden="true" />
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </section>
      <section className="quote-band">
        <div className="site-container quote-band-inner">
          <div><h2>Request pricing and availability</h2><p>Send a single item or a complete material list.</p></div>
          <Link className="button button-primary" to="/contact">Request a Quote</Link>
        </div>
      </section>
    </>
  );
}
