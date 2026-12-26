import { Link } from 'react-router-dom';
import { business, catalogPdf, telHref } from '../config/catalog';

const link = 'inline-block py-1.5 text-white/85 hover:text-white hover:underline underline-offset-4';

const lines = [
  ['industrial-pipes', 'Industrial Pipes & Boiler Tubes'],
  ['ibr-materials', 'IBR Pipe Fittings & Flanges'],
  ['industrial-valves', 'Industrial Valves (Gate, Globe, Ball)'],
  ['engineering-hardware', 'Engineering Hardware & Tools'],
  ['pharma-materials', 'Pharma Aluminium Packaging Bags'],
];

const Footer = () => (
  <footer className="bg-graphite text-white">
    <div className="wrap grid gap-x-10 gap-y-10 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,4fr)_minmax(0,2fr)_minmax(0,3fr)_minmax(0,3fr)] lg:pt-16">
      <div>
        <Link to="/" aria-label="Jay Traders home" className="inline-flex items-center gap-3 rounded-lg bg-white py-2.5 pl-3 pr-5 text-crimson">
          <img src="/images/jay-traders-mark-lg.webp" alt="Jay Traders logo" className="h-12 w-auto" />
          <span className="brand-name text-[1.7rem]">Jay Traders</span>
        </Link>
        <p className="mt-5 max-w-sm leading-relaxed text-white/85">
          Authorised stockist & supplier of IBR-certified pipes, valves, pipe fittings, engineering hardware, and pharmaceutical sterile packaging materials.
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
          <li>IBR Certified</li>
          <li>Est. 2008</li>
          <li>Vadodara, Gujarat</li>
        </ul>
      </div>

      <nav aria-label="Footer navigation">
        <h2 className="mb-2 font-semibold">Navigation</h2>
        <ul>
          <li><Link to="/" className={link}>Home</Link></li>
          <li><Link to="/about" className={link}>About Us</Link></li>
          <li><Link to="/contact" className={link}>Contact & Quotations</Link></li>
          <li><a href={catalogPdf} download="Catalogue-JayTraders.pdf" className={link}>Download Catalog</a></li>
        </ul>
      </nav>

      <nav aria-label="Product lines">
        <h2 className="mb-2 font-semibold">Product Lines</h2>
        <ul>
          {lines.map(([slug, label]) => <li key={slug}><Link to={`/category/${slug}`} className={link}>{label}</Link></li>)}
        </ul>
      </nav>

      <div>
        <h2 className="mb-2 font-semibold">Facility & Dispatch</h2>
        <address className="py-1.5 not-italic leading-relaxed text-white/85">
          303/1/2 Makarpura GIDC,<br />Near Telephone Exchange,<br />Vadodara, Gujarat - 390010
        </address>
        {business.phones.map((phone) => <a key={phone} href={telHref(phone)} className={`${link} mr-5 whitespace-nowrap`}>{phone}</a>)}
        <a href={`mailto:${business.email}`} className={link}>{business.email}</a>
      </div>
    </div>
    <div className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/20 py-6 text-sm text-white/75">
        <p>© {new Date().getFullYear()} Jay Traders. All specifications subject to verification.</p>
        <Link to="/contact" className={`${link} font-semibold`}>Request Bulk Quote</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
