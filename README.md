# Framework modello: Playwright + Cucumber

Modello per test automatizzati delle API che usa `APIRequestContext` di Playwright e scenari Gherkin con Cucumber.

## Requisiti

- Node.js 20 o versione successiva
- npm

## Installazione

```bash
npm install
```

Copia `.env.example` in `.env` e configura l'URL e il timeout in base all'ambiente:

```env
API_BASE_URL=https://jsonplaceholder.typicode.com
API_TIMEOUT_MS=10000
```

## Esecuzione

```bash
npm test
```

Esegui solo gli scenari di esempio:

```bash
npm run test:fumo
```

Genera il report JSON in `reports/cucumber-report.json`:

```bash
npm run test:rapporto
```

## Struttura

```text
features/
  posts.feature                 # Scenari leggibili in Gherkin
  step-definitions/api.steps.js  # Step e validazioni
  support/hooks.js               # Contesto Playwright per scenario
  support/world.js               # Stato isolato per scenario
reports/                         # Report di esecuzione
```

## Creare scenari

Aggiungi file `.feature` in `features/` e implementa gli step in `features/step-definitions/`. Ogni scenario riceve un nuovo contesto HTTP, eliminato automaticamente al termine. Il contesto invia e accetta già JSON; configura autenticazione o header aggiuntivi in `features/support/hooks.js`.

Gli esempi usano JSONPlaceholder: il POST simula la creazione e restituisce `201`, ma non persiste i dati.