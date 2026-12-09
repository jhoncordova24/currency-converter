import { memo } from "react";
import { currencyName } from "../lib/currency";
import Flag from "./Flag";

// El <select> nativo cubre la tarjeta: conserva teclado, búsqueda y selector móvil.
const CurrencySelect = ({ id, label, value, codes, onChange }) => (
  <div className="field">
    <label className="field-label" htmlFor={id}>
      {label}
    </label>
    <div className="select">
      <Flag code={value} />
      <span className="select-text" aria-hidden="true">
        <strong>{value}</strong>
        <small>{currencyName(value)}</small>
      </span>
      <span className="select-chevron" aria-hidden="true" />
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {codes.map((code) => (
          <option key={code} value={code}>
            {code} — {currencyName(code)}
          </option>
        ))}
      </select>
    </div>
  </div>
);

export default memo(CurrencySelect);
