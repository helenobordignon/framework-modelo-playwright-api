const { World, setWorldConstructor } = require('@cucumber/cucumber');

class ApiWorld extends World {
  response;
  responseBody;
}

setWorldConstructor(ApiWorld);

module.exports = { ApiWorld };