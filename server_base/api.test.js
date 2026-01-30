const request = require('supertest');
const app = require('./server');
request(app).get('/api/tasks').expect('Content-Type', /json/).expect(200);
