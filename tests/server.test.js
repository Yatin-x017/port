const request = require('supertest');
const assert = require('assert');
const app = require('../server');

describe('GET /api/health', () => {
  it('responds with ok', async function () {
    const res = await request(app)
      .get('/api/health')
      .set('Accept', 'application/json');

    assert.equal(res.status, 200);
    assert.equal(res.type, 'application/json');
    assert.equal(res.body.status, 'ok');
  });
});
