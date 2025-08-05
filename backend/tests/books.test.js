import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/index.js';

let token;
let bookId;

describe('Book API', () => {
  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/bookclub_test', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    // Signup and login
    await request(app).post('/api/auth/signup').send({
      username: 'bookuser',
      email: 'bookuser@example.com',
      password: 'password123',
    });
    const res = await request(app).post('/api/auth/login').send({
      email: 'bookuser@example.com',
      password: 'password123',
    });
    token = res.body.token;
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  it('should create a book', async () => {
    const res = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Test Book',
        author: 'Test Author',
        description: 'A book for testing',
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Test Book');
    bookId = res.body._id;
  });

  it('should get all books', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.books)).toBe(true);
  });

  it('should get a single book', async () => {
    const res = await request(app).get(`/api/books/${bookId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(bookId);
  });

  it('should update a book', async () => {
    const res = await request(app)
      .put(`/api/books/${bookId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Updated Book' });
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Updated Book');
  });

  it('should delete a book', async () => {
    const res = await request(app)
      .delete(`/api/books/${bookId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Book deleted.');
  });
});
