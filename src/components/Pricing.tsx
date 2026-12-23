import { useState } from 'react';
import { access, pricing } from '../config';
import type { Country } from '../config';
import { useCount } from '../motion';
import { CountrySelect } from './CountrySelect';
import { useDialogs } from './Dialogs';

const { symbol, currency } = pricing;

export function Pricing({ country, onCountry }: { country: Country; onCountry: (c: Country) => void }) {
  const [period, setPeriod] = useState<'month' | 'year'>('month');
  const { openAccess } = useDialogs();
  const { monthly, yearly } = pricing.plans[country.plan];
  const saving = monthly * 12 - yearly;
  const isYear = period === 'year';
  const price = isYear ? yearly : monthly;
  const counted = useCount(price);

  return (
    <section id="pricing" className="band wrap">
      <div className="section-head">
        <h2>One plan, priced for your country</h2>
        <p>Every creator gets the same features. Viewers never pay.</p>
      </div>
      <div className="plan">
        <div className="plan-price">
          <CountrySelect id="price-country" label="Your country" value={country} onChange={onCountry} />
          <fieldset className="switch">
            <legend className="sr-only">Billing period</legend>
            <label><input type="radio" name="period" checked={!isYear} onChange={() => setPeriod('month')} /><span>Monthly</span></label>
            <label><input type="radio" name="period" checked={isYear} onChange={() => setPeriod('year')} /><span>Yearly</span></label>
          </fieldset>
          <p className="price">
            <strong aria-hidden="true">{symbol}{counted}</strong>
            <b className="sr-only" aria-live="polite">{symbol}{price}</b>
            <span>{currency} per {period}</span>
          </p>
          <p className="saving">
            {isYear
              ? `You save ${symbol}${saving} a year compared with paying monthly.`
              : `Or ${symbol}${yearly} a year, which saves you ${symbol}${saving}.`}
          </p>
          <button className="button full" onClick={openAccess}>{access.buttonLabel}</button>
          <p className="hint">{pricing.taxNote}</p>
        </div>
        <ul>{pricing.includes.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
  );
}
