import { reveal } from "../lib/reveal";

const FEATURES = [
  {
    title: "Instantáneo",
    text: "El resultado cambia mientras escribes. Las tasas se descargan una vez y se reutilizan.",
  },
  {
    title: "Global",
    text: "Del sol peruano al yen japonés: elige entre más de 160 monedas del mundo.",
  },
  {
    title: "Privado",
    text: "No pedimos cuenta ni datos personales. Los cálculos ocurren en tu navegador.",
  },
];

const FAQS = [
  {
    q: "¿De dónde salen los tipos de cambio?",
    a: "De la API abierta de ExchangeRate-API, que publica tasas de referencia una vez al día.",
  },
  {
    q: "¿Es el mismo precio que me dará mi banco?",
    a: "No necesariamente. Bancos y casas de cambio añaden su propio margen y comisiones. Usa estas cifras como referencia.",
  },
  {
    q: "¿Qué pasa si falla la conexión?",
    a: "Si ya consultaste las tasas antes en este navegador, verás las últimas guardadas junto con un aviso.",
  },
];

export const Features = () => (
  <section className="section">
    <header className="section-head" ref={reveal} data-reveal>
      <p className="eyebrow">Por qué usarlo</p>
      <h2>Simple por fuera, cuidado por dentro</h2>
    </header>
    <div className="features">
      {FEATURES.map(({ title, text }, i) => (
        <article className="feature" key={title} ref={reveal} data-reveal style={{ "--i": i }}>
          <span>0{i + 1}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  </section>
);

export const Faq = () => (
  <section className="section faq" id="preguntas">
    <header className="section-head" ref={reveal} data-reveal>
      <p className="eyebrow">Preguntas frecuentes</p>
      <h2>Antes de convertir</h2>
    </header>
    {FAQS.map(({ q, a }, i) => (
      <details key={q} ref={reveal} data-reveal style={{ "--i": i }}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>
    ))}
  </section>
);
