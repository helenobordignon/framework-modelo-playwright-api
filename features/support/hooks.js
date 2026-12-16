require('dotenv').config();

const { After, Before } = require('@cucumber/cucumber');
const { request } = require('playwright');

const baseURL = process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com';
const timeout = Number(process.env.API_TIMEOUT_MS || 10000);

Before(async function () {
  this.api = await request.newContext({
    baseURL,
    timeout,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    }
  });
});

After(async function () {
  await this.api?.dispose();
});