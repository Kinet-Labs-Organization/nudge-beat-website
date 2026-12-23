import type { Country } from '../config';
import { useCountryOptions } from '../country';

type Props = { id: string; label: string; value: Country; onChange: (c: Country) => void };

export function CountrySelect({ id, label, value, onChange }: Props) {
  const countryOptions = useCountryOptions();
  const regions = [...new Set(countryOptions.map((c) => c.region))];
  return (
    <div className="country">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value.name} onChange={(e) => onChange(countryOptions.find((c) => c.name === e.target.value) ?? value)}>
        {regions.map((r) => (
          <optgroup key={r} label={r}>
            {countryOptions.filter((c) => c.region === r).map((c) => <option key={c.name}>{c.name}</option>)}
          </optgroup>
        ))}
      </select>
    </div>
  );
}
