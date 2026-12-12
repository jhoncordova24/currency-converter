import Flag from "./Flag";
import { crossRate, currencyName, formatRate } from "../lib/currency";
import { reveal } from "../lib/reveal";

const POPULAR = ["USD", "EUR", "GBP", "PEN", "MXN", "COP", "BRL", "CLP", "JPY"];

const PopularRates = ({ data, base, onPick }) => {
  if (!data) return null;

  return (
    <section className="section" id="tasas">
      <header className="section-head" ref={reveal} data-reveal>
        <p className="eyebrow">Mercado</p>
        <h2>
          Cuánto vale 1 <em>{base}</em>
        </h2>
        <p>Toca una moneda para llevarla al convertidor.</p>
      </header>
      <ul className="rates">
        {POPULAR.filter((code) => code !== base && data.rates[code])
          .slice(0, 8)
          .map((code, i) => (
            <li key={code} ref={reveal} data-reveal style={{ "--i": i % 4 }}>
              <button type="button" className="rate-card" onClick={() => onPick(code)}>
                <Flag code={code} />
                <span className="rate-name">
                  <strong>{code}</strong>
                  <small>{currencyName(code)}</small>
                </span>
                <span className="rate-value">{formatRate(crossRate(data.rates, base, code))}</span>
              </button>
            </li>
          ))}
      </ul>
    </section>
  );
};

export default PopularRates;
