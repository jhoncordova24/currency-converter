import { useMemo, useState } from "react";
import CurrencySelect from "./CurrencySelect";
import { crossRate, formatAmount, formatDate, formatRate } from "../lib/currency";

const Converter = ({ data, error, retry, from, to, setFrom, setTo }) => {
  const [amount, setAmount] = useState("100");
  const codes = useMemo(() => (data ? Object.keys(data.rates).sort() : [from, to]), [data, from, to]);

  const value = Number(amount);
  const isValid = amount !== "" && value >= 0;
  const rate = data ? crossRate(data.rates, from, to) : null;

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const renderResult = () => {
    if (!data && error) {
      return (
        <>
          <p className="result-hint">No pudimos obtener las tasas. Revisa tu conexión.</p>
          <button type="button" className="button button-ghost" onClick={retry}>
            Reintentar
          </button>
        </>
      );
    }
    if (!data) return <p className="result-hint">Obteniendo tipos de cambio…</p>;
    if (!isValid) return <p className="result-hint">Ingresa un importe para convertir.</p>;

    return (
      <div className="result-content" key={`${from}-${to}`}>
        <p className="result-from">
          {formatAmount(value)} {from} equivalen a
        </p>
        <p className="result-value">
          {formatAmount(value * rate)} <span>{to}</span>
        </p>
        <p className="result-rate">
          1 {from} = {formatRate(rate)} {to} · 1 {to} = {formatRate(1 / rate)} {from}
        </p>
      </div>
    );
  };

  return (
    <div className="converter">
      <div className="field">
        <label className="field-label" htmlFor="amount">
          Importe
        </label>
        <input
          id="amount"
          className="amount"
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="pair">
        <CurrencySelect id="from" label="De" value={from} codes={codes} onChange={setFrom} />
        <button type="button" className="swap" onClick={swap} aria-label="Intercambiar monedas">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 7h13m0 0-4-4m4 4-4 4M17 17H4m0 0 4 4m-4-4 4-4" />
          </svg>
        </button>
        <CurrencySelect id="to" label="A" value={to} codes={codes} onChange={setTo} />
      </div>

      <div className="result" aria-live="polite">
        {renderResult()}
      </div>

      {data && (
        <p className="updated">
          {error && "Sin conexión: mostrando las últimas tasas guardadas. "}
          Actualizado el {formatDate(data.updatedAt)}
        </p>
      )}
    </div>
  );
};

export default Converter;
