const assert = require('node:assert/strict');
const { When, Then } = require('@cucumber/cucumber');

When('envio uma requisição {string} para {string}', async function (method, path) {
  this.response = await this.api.fetch(path, { method });
  this.responseBody = await this.response.json();
});

When('envio uma requisição {string} para {string} com o corpo:', async function (method, path, body) {
  this.response = await this.api.fetch(path, {
    method,
    data: JSON.parse(body)
  });
  this.responseBody = await this.response.json();
});

Then('o status da resposta deve ser {int}', function (expectedStatus) {
  assert.equal(this.response.status(), expectedStatus);
});

Then('o campo {string} do JSON deve ser {int}', function (field, expectedValue) {
  assert.equal(this.responseBody[field], expectedValue);
});

Then('o campo {string} do JSON deve ser {string}', function (field, expectedValue) {
  assert.equal(this.responseBody[field], expectedValue);
});

Then('o campo {string} do JSON não deve estar vazio', function (field) {
  assert.ok(this.responseBody[field], `Esperava que o campo "${field}" estivesse preenchido`);
});