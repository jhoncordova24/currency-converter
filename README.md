# Divisa · Convertidor de monedas

Landing page con convertidor de divisas, hecha con React 19 y Vite.

```bash
npm install
npm run dev
```

## Datos

Las tasas vienen de la [API abierta de ExchangeRate-API](https://www.exchangerate-api.com/docs/free):
no requiere API key, se actualiza una vez al día y exige mostrar la atribución del pie de página.
La respuesta se guarda en `localStorage` hasta la siguiente actualización.
