# Framework modelo: Playwright + Cucumber

Template para testes automatizados de API usando `APIRequestContext` do Playwright e cenários em Gherkin com Cucumber.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm install
```

Copie `.env.example` para `.env` e ajuste a URL e o timeout conforme o ambiente:

```env
API_BASE_URL=https://jsonplaceholder.typicode.com
API_TIMEOUT_MS=10000
```

## Executar

```bash
npm test
```

Executar apenas os cenários de exemplo:

```bash
npm run test:smoke
```

Gerar relatório JSON em `reports/cucumber-report.json`:

```bash
npm run test:report
```

## Estrutura

```text
features/
  posts.feature                 # Cenários legíveis em Gherkin
  step-definitions/api.steps.js  # Steps e validações
  support/hooks.js               # Contexto Playwright por cenário
  support/world.js               # Estado isolado por cenário
reports/                         # Relatórios de execução
```

## Criar cenários

Adicione arquivos `.feature` em `features/` e implemente os steps em `features/step-definitions/`. Cada cenário recebe um novo contexto HTTP, descartado automaticamente ao final. O contexto já envia e aceita JSON; configure autenticação ou headers adicionais em `features/support/hooks.js`.

Os exemplos usam JSONPlaceholder: o POST simula a criação e retorna `201`, mas não persiste dados.