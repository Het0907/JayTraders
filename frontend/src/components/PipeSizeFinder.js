import { useState } from 'react';
import { Link } from 'react-router-dom';
import { quoteHref } from '../config/catalog';
import { pipeSizes, schedules, weightPerMetre } from '../config/pipeSizes';

const largest = pipeSizes[pipeSizes.length - 1].od;
const base = largest + 4;

const choice = (active) =>
  `min-h-[44px] whitespace-nowrap rounded border px-1 text-base font-semibold tabular-nums transition-colors ${
    active ? 'border-crimson bg-crimson text-white' : 'border-mill bg-white text-graphite hover:border-graphite'
  }`;

export default function PipeSizeFinder() {
  const [size, setSize] = useState(pipeSizes[10]);
  const [schedule, setSchedule] = useState('80');

  const wall = size.wall[schedule];
  const bore = size.od - 2 * wall;
  const label = `${size.nps}" Sch ${schedule} pipe`;
  const readings = [
    ['Outside diameter', size.od.toFixed(1), 'mm'],
    ['Wall thickness', wall.toFixed(2), 'mm'],
    ['Inside diameter', bore.toFixed(1), 'mm'],
    ['Weight, plain end', weightPerMetre(size.od, wall).toFixed(2), 'kg/m'],
  ];

  return (
    <section aria-labelledby="pipe-size-title" className="bg-fog">
      <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20 lg:py-24">
        <svg
          viewBox={`-2 -2 ${largest + 8} ${largest + 10}`}
          role="img"
          aria-label={`Cross-section of ${label}, drawn to scale against sizes from 1/2 inch to 12 inch`}
          className="mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[500px]"
        >
          {pipeSizes.map((pipe) => (
            <circle key={pipe.nps} cx={largest / 2 + 2} cy={base - pipe.od / 2} r={pipe.od / 2} fill="none" stroke="#AEB8BD" strokeWidth="0.7" />
          ))}
          <circle
            className="pipe-ring"
            fill="none"
            stroke="#C40C2B"
            cx={largest / 2 + 2}
            style={{ r: `${(size.od - wall) / 2}px`, cy: `${base - size.od / 2}px`, strokeWidth: wall }}
            cy={base - size.od / 2}
            r={(size.od - wall) / 2}
          />
        </svg>

        <div>
          <h2 id="pipe-size-title" className="h-section">Check a pipe size</h2>
          <p className="mt-3 max-w-xl text-lg text-steel">
            Pick a nominal size and schedule. The section is drawn to scale, so you can see the wall you are asking for.
          </p>

          <fieldset className="mt-7">
            <legend className="mb-2 font-semibold">Nominal size (inches)</legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-5 xl:grid-cols-7">
              {pipeSizes.map((pipe) => (
                <button key={pipe.nps} type="button" aria-pressed={pipe === size} onClick={() => setSize(pipe)} className={choice(pipe === size)}>
                  {pipe.nps}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="mb-2 font-semibold">Schedule</legend>
            <div className="flex gap-2">
              {schedules.map((item) => (
                <button key={item} type="button" aria-pressed={item === schedule} onClick={() => setSchedule(item)} className={`${choice(item === schedule)} min-w-[76px]`}>
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <dl aria-live="polite" className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-mill pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {readings.map(([name, value, unit]) => (
              <div key={name}>
                <dt className="text-sm text-steel">{name}</dt>
                <dd className="mt-1 whitespace-nowrap text-2xl font-semibold tabular-nums">
                  {value} <span className="text-base font-normal text-steel">{unit}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={quoteHref(label)} className="btn btn-primary">Ask for a price on {size.nps}" Sch {schedule}</Link>
            <p className="max-w-[22rem] text-sm text-steel">Nominal dimensions to ASME B36.10M (DN {size.dn}). We confirm availability with your quote.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
