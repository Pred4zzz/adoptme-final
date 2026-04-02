import request from 'supertest';
import chai from 'chai';
import app from '../src/app.js';

const expect = chai.expect;

describe('Adoptions Test', () => {

  it('GET /api/adoptions', async () => {
    const res = await request(app).get('/api/adoptions');
    expect(res.status).to.equal(200);
  });

  it('POST /api/adoptions/:uid/:pid', async () => {
    const res = await request(app)
      .post('/api/adoptions/1/2');

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('id');
  });

  it('GET /api/adoptions/:aid', async () => {
    const create = await request(app).post('/api/adoptions/1/2');
    const id = create.body.id;

    const res = await request(app).get(`/api/adoptions/${id}`);
    expect(res.status).to.equal(200);
  });

  it('DELETE /api/adoptions/:aid', async () => {
    const create = await request(app).post('/api/adoptions/1/2');
    const id = create.body.id;

    const res = await request(app).delete(`/api/adoptions/${id}`);
    expect(res.status).to.equal(200);
  });

});