const { World, setWorldConstructor } = require('@cucumber/cucumber');

class MondoApi extends World {
  risposta;
  corpoRisposta;
}

setWorldConstructor(MondoApi);

module.exports = { MondoApi };