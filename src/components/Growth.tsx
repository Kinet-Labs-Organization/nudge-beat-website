import { useState } from 'react';
import type { CSSProperties } from 'react';
import { growth, pricing } from '../config';
import type { Country } from '../config';
import { CountrySelect } from './CountrySelect';
import { GrowthMath } from './GrowthMath';

export type Key = keyof typeof growth.inputs;
const keys = Object.keys(growth.inputs) as Key[];
const stages = ['Today', 'Year 1', 'Year 2', 'Year 3'];

const whole = (n: number) => Math.round(n).toLocaleString('en-US');
const money = (n: number) => pricing.symbol + whole(n);
const middle = ([low, high]: readonly [number, number]) => (low + high) / 2;

/**
 * TV viewers who start subscribing. They arrive every month and start watching the month after.
 * Some drift away, so that `keep` percent are still watching a year later.
 * Returns, for today and for each of three years, the extra views and how many are subscribed at the end.
 */
function fromTv(newPerMonth: number, viewsEach: number, keep: number) {
  const stay = (keep / 100) ** (1 / 12);
  const years = [{ views: 0, subscribed: 0 }];
  let subscribed = 0;
  for (let year = 1; year <= 3; year++) {
    let views = 0;
    for (let month = 0; month < 12; month++) {
      views += subscribed * viewsEach;
      subscribed = subscribed * stay + newPerMonth;
    }
    years.push({ views, subscribed });
  }
  return years;
}

type Props = { country: Country; onCountry: (c: Country) => void };

/** What current subscribers earn a creator in each niche, and what TV viewers would add on top. */
export function Growth({ country, onCountry }: Props) {
  const [v, setV] = useState(() => Object.fromEntries(keys.map((k) => [k, growth.inputs[k].start])) as Record<Key, number>);
  const [viewersIn, setViewersIn] = useState<Country | null>(null);
  const [stage, setStage] = useState(3);
  const [showMath, setShowMath] = useState(false);
  const [picked, setPicked] = useState<string>(growth.startNiche);

  const audience = viewersIn ?? country;
  const viewsEach = (v.videos * v.watch) / 100;
  const baseViews = v.subscribers * viewsEach * 12;
  const years = fromTv((v.tv * v.join) / 100, viewsEach, v.keep);

  const rows = growth.niches.map((n) => {
    const rpm = (middle(n.rpm) * middle(audience.rpm)) / growth.nicheTableCountryRpm;
    return { name: n.name, range: n.rpm, rpm, base: (baseViews * rpm) / 1000, extra: years.map((y) => (y.views * rpm) / 1000) };
  });
  const widest = Math.max(...rows.map((r) => r.base + r.extra[3]));
  const mine = rows.find((r) => r.name === picked) ?? rows[0];
  const plan = pricing.plans[country.plan].yearly;

  return (
    <section id="growth" className="band wrap">
      <div className="section-head wide">
        <h2>What are your TV viewers worth?</h2>
        <p>
          Say {whole(v.subscribers)} subscribers watch you on their phones and computers, and engage well. Another {whole(v.tv)} people watch on a TV each month without subscribing. Here is the difference when some of them do.
        </p>
      </div>
      <div className="growth">
        <form className="sliders" onSubmit={(e) => e.preventDefault()}>
          {keys.map((k) => {
            const f = growth.inputs[k];
            const at = f.steps.indexOf(v[k]);
            const shown = `${v[k].toLocaleString('en-US')}${f.suffix}`;
            return (
              <div key={k}>
                <label htmlFor={`grow-${k}`}>{f.label}</label>
                <output htmlFor={`grow-${k}`}>{shown}</output>
                <input
                  id={`grow-${k}`} type="range" min={0} max={f.steps.length - 1} value={at} aria-valuetext={shown}
                  onChange={(e) => setV({ ...v, [k]: f.steps[Number(e.target.value)] })}
                />
              </div>
            );
          })}
        </form>

        <div className="future">
          <div className="places">
            <CountrySelect id="grow-country" label="You are in" value={country} onChange={onCountry} />
            <CountrySelect id="grow-viewers" label="Most of your viewers are in" value={audience} onChange={setViewersIn} />
          </div>

          <fieldset className="switch stages">
            <legend className="sr-only">Point in time</legend>
            {stages.map((s, i) => (
              <label key={s}><input type="radio" name="stage" checked={stage === i} onChange={() => setStage(i)} /><span>{s}</span></label>
            ))}
          </fieldset>
          <p className="stage-note" role="status">
            {stage === 0
              ? `Your subscribers bring in all of this. The ${whole(v.tv)} TV viewers you are missing add nothing yet.`
              : `By the end of year ${stage}, about ${whole(years[stage].subscribed)} TV viewers subscribe and watch like the rest.`}
          </p>

          <fieldset className="niches">
            <legend>Ad income a year, by niche</legend>
            <p className="legend" aria-hidden="true"><span className="is-base">Your subscribers today</span><span className="is-extra">Extra from TV viewers</span></p>
            {rows.map((r) => (
              <label key={r.name}>
                <input type="radio" name="niche" checked={r.name === mine.name} onChange={() => setPicked(r.name)} />
                <span className="niche-name">{r.name}</span>
                <span className="niche-money">{money(r.base)}{stage > 0 && <b> + {money(r.extra[stage])}</b>}</span>
                <span className="niche-bar" aria-hidden="true" style={{ '--base': `${(r.base / widest) * 100}%`, '--extra': `${(r.extra[stage] / widest) * 100}%` } as CSSProperties}>
                  <i /><i />
                </span>
              </label>
            ))}
          </fieldset>

          <div className="yours" role="status">
            <p><strong>{mine.name}</strong>, at about {pricing.symbol}{mine.rpm.toFixed(2)} per 1,000 views</p>
            <dl>
              {[1, 2, 3].map((y) => <div key={y}><dt>Extra in year {y}</dt><dd>{money(mine.extra[y])}</dd></div>)}
              <div><dt>Plan, each year</dt><dd>{money(plan)}</dd></div>
            </dl>
          </div>
        </div>
      </div>

      <div className="honesty">
        <div>
          <h3>{growth.honesty.title}</h3>
          <p>{growth.honesty.text}</p>
        </div>
        <button className="button outline" onClick={() => setShowMath(true)}>See how we calculate this</button>
      </div>
      <p className="small-print">{growth.caution} <a href={growth.cautionUrl} target="_blank" rel="noopener">{growth.cautionSource}</a></p>

      {showMath && (
        <GrowthMath onClose={() => setShowMath(false)} inputs={v} years={years} niche={mine} audience={audience} country={country} plan={plan} />
      )}
    </section>
  );
}
