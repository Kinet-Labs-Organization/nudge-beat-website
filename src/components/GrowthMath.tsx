import { growth, pricing } from '../config';
import type { Country } from '../config';
import { Modal } from './Dialogs';
import type { Key } from './Growth';

const whole = (n: number) => Math.round(n).toLocaleString('en-US');
const usd = (n: number, digits = 0) =>
  pricing.symbol + n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Two decimals, or three when the third one matters. */
const rate = (n: number) => pricing.symbol + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 3 });

type Props = {
  onClose: () => void;
  inputs: Record<Key, number>;
  years: { views: number; subscribed: number }[];
  niche: { name: string; range: readonly [number, number]; rpm: number; base: number; extra: number[] };
  audience: Country;
  country: Country;
  plan: number;
};

/** Every step behind the chart, written out with the visitor's own numbers. */
export function GrowthMath({ onClose, inputs: v, years, niche, audience, country, plan }: Props) {
  const nicheMid = (niche.range[0] + niche.range[1]) / 2;
  const countryMid = (audience.rpm[0] + audience.rpm[1]) / 2;
  const usual = growth.nicheTableCountryRpm;
  const viewsEach = (v.videos * v.watch) / 100;
  const joining = (v.tv * v.join) / 100;
  const stay = (v.keep / 100) ** (1 / 12);
  const total = niche.extra.reduce((a, b) => a + b, 0);

  return (
    <Modal titleId="math-title" onClose={onClose} wide>
      <h2 id="math-title">How we calculate this</h2>
      <p>These are the exact steps behind the chart, using your current settings: {niche.name} as the niche and {audience.name} as your viewers’ country. Results are rounded only when shown.</p>
      <ol className="math">
        <li>
          <h3>Views from your subscribers in a year</h3>
          <p>Subscribers × videos a month × share who watch each video × 12 months</p>
          <p className="sum">{whole(v.subscribers)} × {v.videos} × {v.watch}% × 12 = <b>{whole(v.subscribers * viewsEach * 12)} views</b></p>
        </li>
        <li>
          <h3>What 1,000 views earn (RPM)</h3>
          <p>We take the middle of the range for your niche, then adjust it to where your viewers are. The niche figures come from mostly US, UK and Canadian viewers, whose average is {usd(usual)}. The adjustment is our own estimate.</p>
          <p className="sum">Niche: ({usd(niche.range[0], 2)} + {usd(niche.range[1], 2)}) ÷ 2 = {rate(nicheMid)}</p>
          <p className="sum">{audience.name}: ({usd(audience.rpm[0], 2)} + {usd(audience.rpm[1], 2)}) ÷ 2 = {rate(countryMid)}</p>
          <p className="sum">{rate(nicheMid)} × {rate(countryMid)} ÷ {usd(usual, 2)} = <b>{rate(niche.rpm)} per 1,000 views</b></p>
        </li>
        <li>
          <h3>What you earn today</h3>
          <p>Views ÷ 1,000 × RPM</p>
          <p className="sum">{whole(v.subscribers * viewsEach * 12)} ÷ 1,000 × {rate(niche.rpm)} = <b>{usd(niche.base)} a year</b></p>
        </li>
        <li>
          <h3>TV viewers who start subscribing</h3>
          <p>TV viewers a month × share who subscribe</p>
          <p className="sum">{whole(v.tv)} × {v.join}% = <b>{joining < 10 ? joining.toLocaleString('en-US') : whole(joining)} new subscribers a month</b></p>
        </li>
        <li>
          <h3>How many are still watching</h3>
          <p>{v.keep}% still watch after a year. Spread evenly over 12 months, that is the twelfth root of {v.keep}%.</p>
          <p className="sum">{v.keep}% ^ (1 ÷ 12) = {(stay * 100).toFixed(2)}% stay from one month to the next</p>
          <p className="sum">This month = last month × {(stay * 100).toFixed(2)}% + {joining < 10 ? joining.toLocaleString('en-US') : whole(joining)}</p>
        </li>
        <li>
          <h3>The extra income</h3>
          <p>New subscribers start watching the month after they join, as often as your others: {v.videos} × {v.watch}% = {viewsEach.toLocaleString('en-US')} views a month each. We add up 12 months, then use the same RPM.</p>
          <table>
            <thead><tr><th>Year</th><th>Subscribed at the end</th><th>Extra views</th><th>Extra income</th></tr></thead>
            <tbody>
              {[1, 2, 3].map((y) => (
                <tr key={y}><td>{y}</td><td>{whole(years[y].subscribed)}</td><td>{whole(years[y].views)}</td><td>{usd(niche.extra[y])}</td></tr>
              ))}
            </tbody>
          </table>
        </li>
        <li>
          <h3>Compared with the plan</h3>
          <p>The yearly plan for your country ({country.name}) costs {usd(plan)}, so three years cost {usd(plan * 3)}.</p>
          <p className="sum">{usd(total)} extra − {usd(plan * 3)} = <b>{total >= plan * 3 ? `${usd(total - plan * 3)} more after three years` : `${usd(plan * 3 - total)} short after three years`}</b></p>
        </li>
      </ol>
      <h3>What to keep in mind</h3>
      <ul>
        <li>It counts ad income only, for monetized channels with long videos. Sponsors, memberships and your own products are not included.</li>
        <li>Your current subscribers stay the same in every year.</li>
        <li>{growth.caution} <a href={growth.cautionUrl} target="_blank" rel="noopener">{growth.cautionSource}</a></li>
        <li>RPM ranges are reported by creators, not published by YouTube. Countries we have no figures for use a worldwide average of $2 to $4. <a href={growth.rpmUrl} target="_blank" rel="noopener">{growth.rpmSource}</a></li>
        <li>For most channels, 8% to 14% of subscribers watching a video is healthy. Our starting value of {growth.inputs.watch.start}% is a very engaged channel. <a href={growth.watchUrl} target="_blank" rel="noopener">{growth.watchSource}</a></li>
      </ul>
      <p className="notice">{growth.honesty.text}</p>
    </Modal>
  );
}
