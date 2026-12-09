const LOCALE = "es-PE";

const names = new Intl.DisplayNames(["es"], { type: "currency" });

export const currencyName = (code) => {
  const name = names.of(code) ?? code;
  return name.charAt(0).toUpperCase() + name.slice(1);
};

// Monedas cuyo código no empieza con el código ISO de un país.
const FLAG_EXCEPTIONS = { EUR: "eu", ANG: "cw", XCG: "cw" };

export const flagUrl = (code) => {
  const country =
    FLAG_EXCEPTIONS[code] ??
    (code.startsWith("X") ? null : code.slice(0, 2).toLowerCase());
  return country ? `https://flagcdn.com/${country}.svg` : null;
};

const money = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const precise = new Intl.NumberFormat(LOCALE, { maximumSignificantDigits: 5 });

// Los valores menores a 1 necesitan más decimales para no mostrarse como 0.00
export const formatAmount = (value) =>
  value !== 0 && Math.abs(value) < 1 ? precise.format(value) : money.format(value);

export const formatRate = (value) => precise.format(value);

export const formatDate = (unixSeconds) =>
  new Intl.DateTimeFormat(LOCALE, { dateStyle: "long", timeStyle: "short" }).format(
    unixSeconds * 1000
  );

// Las tasas vienen con base USD: el cruce entre dos monedas es un cociente.
export const crossRate = (rates, from, to) => rates[to] / rates[from];
