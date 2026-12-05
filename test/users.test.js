const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const { pool, initializeDatabase } = require('../src/db');

const testEmail = `integration-${process.pid}-${Date.now()}@example.com`;

beforeAll = async () => {
  await initializeDatabase();
};

afterAll = async () => {
  await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
  await pool.end();
};

test('POST /users creates and stores a user', async (t) => {
  await beforeAll();
  t.after(afterAll);

  const response = await request(app)
    .post('/users')
    .send({ name: 'Integration Test User', email: testEmail })
    .expect(201);

  assert.equal(response.body.name, 'Integration Test User');
  assert.equal(response.body.email, testEmail);
  assert.ok(response.body.id);

  const storedUser = await pool.query(
    'SELECT id, name, email FROM users WHERE email = $1',
    [testEmail]
  );

  assert.equal(storedUser.rowCount, 1);
  assert.equal(storedUser.rows[0].name, 'Integration Test User');
  assert.equal(storedUser.rows[0].email, testEmail);
});
