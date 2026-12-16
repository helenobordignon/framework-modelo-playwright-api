require('dotenv').config();

const { After, Before } = require('@cucumber/cucumber');
const { request } = require('playwright');

const urlBase = process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com';
const tempoMassimoAttesa = Number(process.env.API_TIMEOUT_MS || 10000);

Before(async function () {
  this.api = await request.newContext({
    baseURL: urlBase,
    timeout: tempoMassimoAttesa,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    }
  });
});

After(async function () {
  await this.api?.dispose();
});