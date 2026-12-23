import { useSyncExternalStore } from 'react';
import { countries } from './config';
import type { Country } from './config';
import { timeZones } from './timeZones';

const fallback = countries[countries.length - 1];

/**
 * The visitor's country, suggested from the browser's time zone. Nothing is sent or stored, and visitors can change it.
 * A country without its own row in the config gets the standard price and the worldwide average RPM.
 */
function detect(): Country {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const code = Object.keys(timeZones).find((c) => timeZones[c].split(' ').includes(zone));
  if (!code) return fallback;
  const listed = countries.find((c) => c.code === code);
  if (listed) return listed;
  const name = new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code;
  return { ...fallback, name, code, region: 'Your location' };
}

let detected: Country | undefined;
const unchanging = () => () => {};

/**
 * The prerendered HTML uses the worldwide fallback, so it never carries the build machine's time zone.
 * The browser switches to the visitor's own country straight after the page loads.
 */
export const useVisitorCountry = () =>
  useSyncExternalStore(unchanging, () => (detected ??= detect()), () => fallback);

export function useCountryOptions() {
  const visitor = useVisitorCountry();
  return countries.includes(visitor) ? countries : [visitor, ...countries];
}
