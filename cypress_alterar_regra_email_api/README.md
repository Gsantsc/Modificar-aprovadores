# Cypress - Alterar Regra Hierarquia (com e-mails de aprovação)

## Passos
1. Edite `cypress.env.json` e coloque seu token em `authToken` (formato: Bearer xxxxx).
2. Ajuste `codigo_regra` para um ID válido nas fixtures, se necessário.
3. Instale as dependências: `npm install`.
4. Rode visualmente: `npm run open` (spec: cypress/e2e/api/alterarRegraEmail.cy.js).
5. Rode headless: `npm test` e gere relatório: `npm run report`.

Relatórios em `cypress/reports` e `mochawesome-report`.
