import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/index.js';

describe('Auth API', () => {
  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/bookclub_test', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  const user = {
    username: 'testuser',
    email: 'testuser@example.com',
    password: 'password123',
  };

  it('should sign up a user', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send(user);
    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User created successfully.');
  });

  it('should not allow duplicate signup', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send(user);
    expect(res.statusCode).toBe(409);
  });

  it('should login a user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: user.email, password: user.password });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.email).toBe(user.email);
  });
});
