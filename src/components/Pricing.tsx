import { useState } from 'react';
import { pricing, product } from '../config';
import { useCount } from '../motion';

const { symbol, currency, periods } = pricing;
const monthly = periods[0].price;
const money = (n: number) => symbol + (Number.isInteger(n) ? String(n) : n.toFixed(2));

/** One plan, Pro, the same price everywhere, billed three ways. */
export function Pricing() {
  const [key, setKey] = useState<string>(periods[0].key);
  const period = periods.find((p) => p.key === key) ?? periods[0];
  const counted = useCount(period.price);
  const saving = monthly * period.months - period.price;

  return (
    <section id="pricing" className="band wrap">
      <div className="section-head">
        <h2>One plan: Pro</h2>
        <p>The same price everywhere. Viewers never pay.</p>
      </div>
      <div className="plan">
        <div className="plan-price">
          <fieldset className="switch three">
            <legend className="sr-only">Billing period</legend>
            {periods.map((p) => (
              <label key={p.key}>
                <input type="radio" name="period" checked={p.key === key} onChange={() => setKey(p.key)} />
                <span>{p.label}</span>
              </label>
            ))}
          </fieldset>
          <p className="price">
            <strong aria-hidden="true">{symbol}{counted}</strong>
            <b className="sr-only" aria-live="polite">{symbol}{period.price}</b>
            <span>{currency} per {period.per}</span>
          </p>
          <p className="saving">
            {saving > 0
              ? `That is ${money(period.price / period.months)} a month, ${money(saving)} less than paying monthly.`
              : `Or ${money(periods[2].price)} a year, which saves ${money(monthly * 12 - periods[2].price)}.`}
          </p>
          <p className="free"><b>Free:</b> {pricing.freeNote}</p>
          <a className="button full" href={product.studioUrl}>Get started</a>
          <p className="hint">{pricing.taxNote} {pricing.trialNote} {pricing.merchantNote}</p>
        </div>
        <ul>{pricing.includes.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
  );
}
