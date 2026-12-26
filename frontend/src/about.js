import { Link } from 'react-router-dom';
import { business, findLine } from './config/catalog';
import { PageHeader, QuoteBand } from './components/ui';
import { Seo } from './seo';

const facts = [
  ['Trading Since', '2008'],
  ['Industrial Clients', '500+'],
  ['Core Verticals', '5'],
  ['IBR Compliant', '100%'],
];

const standards = [
  ['IBR Certified Stock', 'Every valve, fitting, and pressure line product is delivered with authentic batch test reports, heat numbers, and IBR certificates.'],
  ['Pan-India Dispatch', 'Strategically located at Makarpura GIDC, Vadodara with 48–72 hour dispatch turnaround across industrial hubs throughout India.'],
  ['17+ Years of Industry Trust', 'Supplying premier chemical, pharmaceutical, power, and manufacturing plants since 2008 with zero tolerance for rejected batches.'],
  ['Long-Term Partnerships', 'We focus on building lasting relationships with transparent bulk pricing, technical guidance, and dedicated account support.'],
];

const categories = [
  { title: 'Industrial Pipes', slug: 'industrial-pipes', desc: 'Seamless & ERW boiler pipes and pressure tubing.' },
  { title: 'IBR Pipe Fittings', slug: 'ibr-materials', desc: 'Certified thermal fittings, flanges & pressure plates.' },
  { title: 'Industrial Valves', slug: 'industrial-valves', desc: 'Gate, globe, ball & pneumatic actuator valves.' },
  { title: 'Engineering Hardware', slug: 'engineering-hardware', desc: 'Welding electrodes, Taparia tools & abrasives.' },
  { title: 'Pharma Materials', slug: 'pharma-materials', desc: 'Sterile moisture-barrier aluminium packaging bags.' },
];

const AboutUs = () => (
  <div>
    <Seo
      title="About Jay Traders | Industrial Supplier in Vadodara Since 2008"
      description="Since 2008, Jay Traders has supplied certified industrial pipes, IBR boiler fittings, valves and engineering hardware from Makarpura GIDC, Vadodara."
      path="/about"
      crumbs={[['Home', '/'], ['About us', '/about']]}
    />
    <PageHeader title="Engineering Reliability & Quality Materials For Over 17 Years" image="/images/page-pipes.webp" cutout imageAlt="Stack of IBR seamless steel pipes">
      <p>Jay Traders is a premier stockist and trading enterprise supplying certified industrial pipes, IBR boiler fittings, valves, engineering hardware, and pharmaceutical sterile materials across India.</p>
    </PageHeader>

    <section className="wrap grid gap-x-20 gap-y-12 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:py-24">
      <div>
        <p className="mb-3 text-lg text-steel">Company Profile & Heritage</p>
        <h2 className="h-section max-w-2xl">From Makarpura GIDC to Pan-India Industrial Partner</h2>
        <div className="mt-7 max-w-[42rem] space-y-5 text-lg leading-relaxed">
          <p>Founded in 2008 in the industrial belt of Makarpura GIDC, Vadodara, Jay Traders was established with a clear mandate: to eliminate delays and quality rejections in industrial supply chains.</p>
          <p>Over the past 17 years, we have scaled our warehouse stock and technical sourcing capabilities to become a dependable single-source vendor for power plants, chemical refineries, pharmaceutical manufacturing units, and engineering contractors.</p>
          <p>Whether supplying heavy-gauge IBR certified pressure fittings or critical cleanroom pharmaceutical packaging materials, every consignment is inspected and verified before dispatch.</p>
        </div>
      </div>
      <dl className="self-start border-t border-mill lg:mt-2">
        {facts.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-6 border-b border-mill py-4">
            <dt className="text-lg text-steel">{label}</dt>
            <dd className="display text-3xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="bg-graphite text-white">
      <div className="wrap grid gap-x-20 gap-y-12 py-16 md:grid-cols-2 lg:py-20">
        <div>
          <h2 className="display text-2xl sm:text-3xl">Our Mission</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">To supply fully certified, mill-tested engineering and pharmaceutical materials with precision timing, empowering plant operations and ensuring total safety compliance.</p>
        </div>
        <div>
          <h2 className="display text-2xl sm:text-3xl">Our Quality Promise</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">No counterfeit stock, no mismatched metallurgy, and no dispatch without complete test documents. We stand behind every product delivered to your site.</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="standards-title" className="wrap py-16 lg:py-24">
      <h2 id="standards-title" className="h-section">Why Industry Leaders Depend On Us</h2>
      <dl className="mt-8 border-t border-mill">
        {standards.map(([title, text]) => (
          <div key={title} className="grid gap-x-12 gap-y-2 border-b border-mill py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <dt className="text-xl font-semibold">{title}</dt>
            <dd className="max-w-2xl text-lg leading-relaxed text-steel">{text}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section aria-labelledby="range-title" className="bg-fog">
      <div className="wrap py-16 lg:py-20">
        <h2 id="range-title" className="h-section">What We Supply & Distribute</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((line) => (
            <li key={line.slug}>
              <Link to={`/category/${line.slug}`} className="group block">
                <img src={findLine(line.slug).image} alt={line.title} loading="lazy" className="aspect-square w-full rounded-lg bg-white object-cover" />
                <h3 className="mt-3 text-lg font-semibold leading-snug group-hover:text-crimson group-hover:underline group-hover:underline-offset-4">{line.title}</h3>
                <p className="mt-1 leading-snug text-steel">{line.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <QuoteBand
      title="Partner With A Certified Industrial Stockist"
      text="Contact our Vadodara office today for material test certificates, technical sizing sheets, or custom bulk tender pricing."
      action="Contact Sales Team"
      phone={business.phones[0]}
    />
  </div>
);

export default AboutUs;
