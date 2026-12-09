const Hero = ({ total }) => (
  <section className="hero">
    <p className="eyebrow">Convertidor de divisas</p>
    <h1>
      Tu dinero, en <em>cualquier moneda</em>.
    </h1>
    <p className="lead">
      Tipos de cambio de referencia con una experiencia clara y elegante. Sin registro, sin
      anuncios y con resultados al instante.
    </p>
    <div className="hero-actions">
      <a className="button button-gold" href="#convertidor">
        Convertir ahora
      </a>
      <a className="button button-ghost" href="#preguntas">
        Cómo funciona
      </a>
    </div>
    <dl className="stats">
      <div>
        <dt>Divisas</dt>
        <dd>{total ?? "160+"}</dd>
      </div>
      <div>
        <dt>Actualización</dt>
        <dd>Diaria</dd>
      </div>
      <div>
        <dt>Costo</dt>
        <dd>Gratis</dd>
      </div>
    </dl>
  </section>
);

export default Hero;
