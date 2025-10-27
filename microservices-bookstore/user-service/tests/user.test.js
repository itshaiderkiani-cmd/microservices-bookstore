const request = require('supertest');
const app = require('../index');

describe('User service basic', ()=>{
  it('health check', async ()=>{
    const res = await request(app).get('/profile/1');
    expect([200,404]).toContain(res.statusCode);
  }, 10000);
});
