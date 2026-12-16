const assert = require('node:assert/strict');
const { When, Then } = require('@cucumber/cucumber');

When('invio una richiesta {string} a {string}', async function (metodo, percorso) {
  this.risposta = await this.api.fetch(percorso, { method: metodo });
  this.corpoRisposta = await this.risposta.json();
});

When('invio una richiesta {string} a {string} con il corpo:', async function (metodo, percorso, corpo) {
  this.risposta = await this.api.fetch(percorso, {
    method: metodo,
    data: JSON.parse(corpo)
  });
  this.corpoRisposta = await this.risposta.json();
});

Then('lo stato della risposta deve essere {int}', function (statoAtteso) {
  assert.equal(this.risposta.status(), statoAtteso);
});

Then('il campo {string} del JSON deve essere {int}', function (campo, valoreAtteso) {
  assert.equal(this.corpoRisposta[campo], valoreAtteso);
});

Then('il campo {string} del JSON deve essere {string}', function (campo, valoreAtteso) {
  assert.equal(this.corpoRisposta[campo], valoreAtteso);
});

Then('il campo {string} del JSON non deve essere vuoto', function (campo) {
  assert.ok(this.corpoRisposta[campo], `Il campo "${campo}" dovrebbe essere valorizzato`);
});