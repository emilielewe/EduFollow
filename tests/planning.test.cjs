const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { NestFactory } = require('@nestjs/core');
const { PlanningModule } = require('../backend/dist/planning.js');
const { charger, dateFr } = require('../frontend/planning.ts');

let app, url;
before(async () => {
  process.env.DB_PATH = ':memory:';
  app = await NestFactory.create(PlanningModule, { logger: false, abortOnError: false });
  await app.listen(0, '127.0.0.1');
  url = await app.getUrl();
});
after(async () => {
  await app?.close();
});

test('Les deux interfaces affichent la date au format jour/mois/année', () => {
  assert.equal(dateFr('2027-01-08'), '08/01/2027');
});

test('GET /devoirs renvoie du JSON avec les champs attendus', async () => {
  const response = await fetch(url + '/devoirs');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const items = await response.json();
  assert.equal(items.length, 2);
  assert.deepEqual(
    items.find((d) => d.id === 1),
    {
      id: 1,
      titre: 'Présenter le portfolio',
      echeance: '2027-01-15',
    },
  );
});

test('Le client reçoit les devoirs par échéance croissante depuis SQLite', async () => {
  const items = await charger(url);
  assert.deepEqual(
    items.map((d) => d.echeance),
    ['2027-01-08', '2027-01-15'],
  );
});

test('Le client signale une erreur HTTP au lieu d’afficher une liste vide', async () => {
  await assert.rejects(charger(url + '/inconnu'), /Planning indisponible/);
});
