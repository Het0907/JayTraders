import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { catalogPdf, productLines } from './config/catalog';
import { QuoteBand } from './components/ui';
import { Seo } from './seo';

const featuredLines = productLines.filter((line) => line.slug !== 'pharma-materials');

// Homepage pictures, each composed for the exact shape of its space.
// tile: product catalog. hero: transparent cut-out for the top banner.
const homeImages = {
  'industrial-pipes': { alt: 'Stack of IBR seamless steel pipes', tile: '/images/home-pipes.webp', hero: '/images/hero-pipes.webp' },
  'ibr-materials': { alt: 'Pipe elbows, reducer, flange, union, cap, cross and nipple', tile: '/images/home-fittings.webp', hero: '/images/hero-fittings.webp' },
  'industrial-valves': { alt: 'Stainless steel gate, globe, ball and butterfly valves', tile: '/images/home-valves.webp', hero: '/images/hero-valves.webp' },
  'engineering-hardware': { alt: 'Welding electrodes, wire, spanners, drill bits and cutting discs', tile: '/images/home-hardware.webp', hero: '/images/hero-hardware.webp' },
  'pharma-materials': { alt: 'Aluminium pouches for pharmaceutical packaging', tile: '/images/home-pharma.webp' },
};

const facts = [
  ['IBR-certified stock', 'Batch test reports and IBR documentation.'],
  ['48–72 hour dispatch', 'Tracked deliveries across India.'],
  ['Based in Vadodara', 'Supplying industrial buyers since 2008.'],
];

function ProductShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => typeof window === 'undefined' || !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const active = featuredLines[index];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((previous) => (previous + 1) % featuredLines.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [playing]);

  const fade = (position) => `motion-safe:transition-opacity motion-safe:duration-500 ${position === index ? 'opacity-100' : 'opacity-0'}`;

  return (
    <section aria-label="Featured product categories" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-maroon pt-[80vw] text-white sm:pt-[58vw] lg:pt-0">
      <div className="absolute inset-x-0 top-0 -z-10 h-[78vw] sm:h-[56vw] lg:h-full" aria-hidden="true">
        <div className="bore bore-hero">
          {featuredLines.map((line, position) => (
            <img
              key={line.slug}
              src={homeImages[line.slug].hero}
              alt={homeImages[line.slug].alt}
              fetchpriority={position === 0 ? 'high' : 'low'}
              className={`bore-cutout ${line.slug === 'industrial-pipes' ? 'bore-cutout-wide' : ''} ${fade(position)}`}
            />
          ))}
        </div>
      </div>

      <div className="wrap flex flex-col justify-center pb-10 pt-6 lg:min-h-[40rem] lg:py-14">
        <div className="lg:max-w-[48%]">
          <p className="mb-4 text-lg text-white/85">Vadodara, India. Since 2008</p>
          <div className="grid" aria-live={playing ? 'off' : 'polite'}>
            {featuredLines.map((line, position) => (
              <div key={line.slug} aria-hidden={position !== index} className={`col-start-1 row-start-1 ${fade(position)} ${position === index ? '' : 'pointer-events-none select-none'}`}>
                <p className="display text-[2.4rem] sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]">{line.name}</p>
                <p className="mt-5 max-w-[29rem] text-lg leading-relaxed text-white/85 sm:text-xl sm:leading-relaxed">{line.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={`/category/${active.slug}`} onFocus={() => setPlaying(false)} className="btn btn-white">Explore category</Link>
            <Link to="/contact" className="btn btn-line-white">Request a quote</Link>
          </div>
          <div className="mt-10 flex items-start gap-3">
            <div className="grid flex-1 grid-cols-2 gap-x-4 sm:grid-cols-4">
              {featuredLines.map((line, position) => (
                <button
                  type="button"
                  key={line.slug}
                  aria-label={`Show ${line.name}`}
                  aria-pressed={index === position}
                  onClick={() => { setIndex(position); setPlaying(false); }}
                  className={`min-h-[2.75rem] border-t-[3px] py-2.5 text-left text-sm font-semibold leading-snug ${index === position ? 'border-white text-white' : 'border-white/30 text-white/80 hover:border-white/70 hover:text-white'}`}
                >
                  {line.name}
                </button>
              ))}
            </div>
            <button type="button" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)} className="grid h-11 w-11 shrink-0 place-items-center rounded hover:bg-white/10">
              {playing ? <Pause size="1.125rem" /> : <Play size="1.125rem" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductLine({ line, className, imageClass }) {
  return (
    <Link to={`/category/${line.slug}`} className={`group flex flex-col ${className}`}>
      <div className={`overflow-hidden rounded-lg bg-fog ${imageClass}`}>
        <img src={homeImages[line.slug].tile} alt={homeImages[line.slug].alt} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <h3 className="display mt-5 text-2xl decoration-crimson decoration-2 underline-offset-[6px] group-hover:text-crimson group-hover:underline">{line.name}</h3>
      <p className="mt-2 max-w-lg text-lg leading-snug text-steel">{line.description}</p>
    </Link>
  );
}

export default function IndustrialHomepage() {
  const [pipes, fittings, ...rest] = productLines;

  return (
    <div>
      <Seo
        title="Jay Traders"
        shareTitle="Jay Traders | IBR Pipes, Fittings, Valves & Engineering Hardware Supplier in Vadodara"
        description="Industrial pipes, IBR pipe fittings, flanges, valves, engineering hardware and pharma packaging from Vadodara."
        path="/"
        showBusiness
      />
      {/* The banner names repeat in the catalog below, so the page has one main heading of its own. */}
      <h1 className="sr-only">Jay Traders: industrial pipes, IBR fittings, valves and engineering hardware in Vadodara</h1>
      <ProductShowcase />

      <section aria-label="Supply and dispatch" className="border-b border-mill">
        <dl className="wrap grid gap-x-10 gap-y-6 py-9 md:grid-cols-3">
          {facts.map(([title, detail]) => (
            <div key={title}>
              <dt className="text-xl font-semibold">{title}</dt>
              <dd className="mt-1 text-lg leading-snug text-steel">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="product-lines" aria-labelledby="catalog-title" className="wrap scroll-mt-28 py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 id="catalog-title" className="h-section">Product catalog</h2>
          <a href={catalogPdf} className="text-link py-2">View brochure (PDF)</a>
        </div>
        <div className="mt-9 grid gap-x-8 gap-y-14 md:grid-cols-6">
          <ProductLine line={pipes} className="md:col-span-3" imageClass="aspect-[3/2]" />
          <ProductLine line={fittings} className="md:col-span-3" imageClass="aspect-[3/2]" />
          {rest.map((line) => (
            <ProductLine key={line.slug} line={line} className="md:col-span-2" imageClass="aspect-[4/3]" />
          ))}
        </div>
      </section>

      <QuoteBand
        title="Need pricing for a bulk order?"
        text="Send your bill of quantities or drawing for a quote within one working day."
        action="Request bulk pricing"
      />
    </div>
  );
}
