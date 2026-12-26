import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, FileText, MapPin, Pause, Play, ShieldCheck, Truck } from "lucide-react";
import { catalogPdf, productLines } from "./config/catalog";

const container = "mx-auto w-full max-w-[1520px] px-5 sm:px-9 lg:px-16";
const primaryButton = "inline-flex min-h-[48px] items-center justify-center gap-3 rounded-sm bg-[#c8102e] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a40d26]";

const featuredLines = productLines.filter((line) => line.slug !== "pharma-materials");

function ProductShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const active = featuredLines[index];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((previous) => (previous + 1) % featuredLines.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
      <section aria-label="Featured product categories" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-[#141715] text-white">
        {featuredLines.map((line, position) => (
          <img
          key={line.slug}
          src={position === 0 ? "/images/industrial-hero.webp" : line.image}
          alt=""
          fetchpriority={position === 0 ? "high" : "auto"}
          className={`absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center] md:object-center motion-safe:transition-opacity motion-safe:duration-700 ${position === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,16,15,.91),rgba(12,16,15,.75)_36%,rgba(12,16,15,.04)_78%)] max-md:bg-[linear-gradient(0deg,rgba(12,16,15,.97),rgba(12,16,15,.85)_48%,rgba(12,16,15,.05)_96%)]" />
        <div className={`${container} pb-10 pt-36 sm:pb-14 md:py-20 xl:py-24`}>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.14em] text-[#f4dec0]">
            <span className="h-px w-8 bg-[#e8a324]" aria-hidden="true" />
            Vadodara, India · Since 2008
          </p>
          <div className="grid" aria-live={playing ? "off" : "polite"}>
            {featuredLines.map((line, position) => (
              <div key={line.slug} aria-hidden={position !== index} className={`col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-500 ${position === index ? "opacity-100" : "pointer-events-none select-none opacity-0"}`}>
                <h1 className="jt-display max-w-2xl text-[clamp(2.45rem,5.4vw,5.4rem)] font-bold leading-[1.05] tracking-tight">{line.name}</h1>
                <p className="mt-5 max-w-[29rem] text-base leading-relaxed text-stone-200 sm:text-lg">{line.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to={`/category/${active.slug}`} onFocus={() => setPlaying(false)} className={primaryButton}>Explore category <ArrowRight size={17} /></Link>
            <Link to="/contact" className="inline-flex min-h-[48px] items-center rounded-sm border border-white/60 bg-black/20 px-5 py-3 text-sm font-bold transition-colors hover:bg-white hover:text-black">Request a quote</Link>
          </div>
          <div className="mt-6 flex w-fit items-center gap-1 rounded-full bg-black/60 px-2">
            {featuredLines.map((line, position) => (
              <button type="button" key={line.slug} aria-label={`Show ${line.name}`} aria-pressed={index === position}
                onClick={() => { setIndex(position); setPlaying(false); }}
                className="grid h-11 w-8 place-items-center">
                <span className={`h-1 rounded-full ${index === position ? "w-7 bg-[#e8a324]" : "w-4 bg-white/60"}`} />
              </button>
            ))}
            <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)} className="grid h-11 w-11 place-items-center">
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>
      </section>
  );
}

export default function IndustrialHomepage() {
  return (
    <div className="bg-[#f7f6f2] text-[#202522]">
      <ProductShowcase />

      <section id="product-lines" aria-labelledby="catalog-title" className={`${container} scroll-mt-28 py-12 sm:py-16`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-stone-300 pb-5">
          <h2 id="catalog-title" className="jt-display text-4xl font-bold tracking-tight sm:text-5xl">Product catalog</h2>
          <a href={catalogPdf} className="inline-flex items-center gap-2 text-sm font-semibold text-[#aa112a] hover:underline"><FileText size={17} /> View brochure <span className="text-xs">(PDF)</span></a>
        </div>
        <div className="grid gap-x-4 gap-y-7 min-[460px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {productLines.map((line) => (
            <Link key={line.slug} to={`/category/${line.slug}`} className="group block rounded-sm focus-visible:outline-offset-4">
              <div className="aspect-[3/2] overflow-hidden rounded-sm bg-stone-200">
                <img src={line.image} alt="" loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
              </div>
              <div className="mt-4 flex items-start justify-between gap-2">
                <h3 className="jt-display text-xl font-semibold leading-tight group-hover:text-[#aa112a]">{line.name}</h3>
                <ArrowUpRight size={18} className="mt-1 shrink-0 text-[#aa112a]" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{line.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-300 bg-white" aria-label="Supply and dispatch">
        <div className={`${container} grid gap-6 py-8 sm:grid-cols-3`}>
          {[
            { icon: ShieldCheck, title: "IBR-certified stock", detail: "Batch test reports and IBR documentation." },
            { icon: Truck, title: "48–72 hour dispatch", detail: "Tracked deliveries across India." },
            { icon: MapPin, title: "Based in Vadodara", detail: "Supplying industrial buyers since 2008." },
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-start gap-3">
              <Icon size={24} className="mt-1 shrink-0 text-[#a80e29]" />
              <div><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm text-stone-600">{detail}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#202724] text-white">
        <div className={`${container} flex flex-wrap items-center justify-between gap-6 py-12 sm:py-16`}>
          <div>
            <h2 className="jt-display text-4xl font-bold">Need pricing for a bulk order?</h2>
            <p className="mt-3 max-w-xl text-stone-300">Send your bill of quantities or drawing for a quote within one working day.</p>
          </div>
          <Link to="/contact" className={primaryButton}>Request bulk pricing <ArrowRight size={17} /></Link>
        </div>
      </section>
    </div>
  );
}
