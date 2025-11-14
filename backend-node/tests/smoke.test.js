const request = require('supertest');
const app = require('../server');

describe('smoke', function() {
  it('GET / should return 200', async function() {
    const res = await request(app).get('/');
    if (res.status !== 200) throw new Error('Expected 200 OK');
  });
});
