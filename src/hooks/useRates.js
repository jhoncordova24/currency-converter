import { useCallback, useEffect, useState } from "react";

const API_URL = "https://open.er-api.com/v6/latest/USD";
const CACHE_KEY = "divisa:rates";

const readCache = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    return cached?.rates ? cached : null;
  } catch {
    return null;
  }
};

const writeCache = (data) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Sin almacenamiento disponible: la app funciona igual, solo sin caché.
  }
};

const isFresh = (data) => Boolean(data) && Date.now() < data.nextUpdate * 1000;

// Una sola petición trae todas las tasas; se reutiliza hasta la próxima actualización.
const useRates = () => {
  const [data, setData] = useState(readCache);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (isFresh(readCache())) return;

    const controller = new AbortController();

    const load = async () => {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const json = await response.json();
        if (json.result !== "success") throw new Error("Respuesta no válida");

        const next = {
          rates: json.rates,
          updatedAt: json.time_last_update_unix,
          nextUpdate: json.time_next_update_unix,
        };
        writeCache(next);
        setData(next);
        setError(false);
      } catch (err) {
        if (err.name !== "AbortError") setError(true);
      }
    };

    load();
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setError(false);
    setAttempt((n) => n + 1);
  }, []);

  return { data, error, retry };
};

export default useRates;
