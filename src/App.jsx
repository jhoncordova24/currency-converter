import { useState } from "react";
import Converter from "./components/Converter";
import Hero from "./components/Hero";
import { Faq, Features } from "./components/Info";
import PopularRates from "./components/PopularRates";
import useRates from "./hooks/useRates";

const App = () => {
  const { data, error, retry } = useRates();
  const [from, setFrom] = useState("PEN");
  const [to, setTo] = useState("USD");

  const pickCurrency = (code) => {
    setTo(code);
    document.getElementById("convertidor").scrollIntoView();
  };

  return (
    <>
      <nav className="nav">
        <a className="brand" href="#">
          Divisa<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#convertidor">Convertidor</a>
          <a href="#tasas">Tasas</a>
          <a href="#preguntas">Preguntas</a>
        </div>
      </nav>

      <main>
        <Hero total={data && Object.keys(data.rates).length} />
        <section className="converter-section" id="convertidor" aria-label="Convertidor">
          <Converter {...{ data, error, retry, from, to, setFrom, setTo }} />
        </section>
        <PopularRates data={data} base={from} onPick={pickCurrency} />
        <Features />
        <Faq />
      </main>

      <footer className="footer">
        <p>Las tasas son referenciales y no constituyen asesoría financiera.</p>
        <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">
          Rates By Exchange Rate API
        </a>
      </footer>
    </>
  );
};

export default App;
