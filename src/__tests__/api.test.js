import request from 'supertest';
import app from '../index.js';

describe('Taxi API Endpoints', () => {
  describe('GET /', () => {
    it('should return health check message', async () => {
      const res = await request(app).get('/');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('message');
      expect(res.body.message).toBe('Taxiapp API is running');
    });
  });

  describe('GET /api/taxis', () => {
    it('should return list of available taxis', async () => {
      const res = await request(app).get('/api/taxis');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('availableTaxis');
      expect(Array.isArray(res.body.availableTaxis)).toBe(true);
      expect(res.body.availableTaxis.length).toBeGreaterThan(0);
    });

    it('should have valid taxi structure', async () => {
      const res = await request(app).get('/api/taxis');
      const taxi = res.body.availableTaxis[0];
      expect(taxi).toHaveProperty('id');
      expect(taxi).toHaveProperty('driver');
      expect(taxi).toHaveProperty('vehicle');
      expect(taxi).toHaveProperty('status');
      expect(taxi.status).toBe('available');
    });
  });

  describe('POST /api/taxis/book', () => {
    it('should book a taxi successfully', async () => {
      const bookingData = {
        passengerName: 'Jane Doe',
        pickupLocation: 'Centre Ville',
        destination: 'Gare'
      };
      const res = await request(app)
        .post('/api/taxis/book')
        .send(bookingData);
      
      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('booking');
      expect(res.body.booking).toHaveProperty('id');
      expect(res.body.booking.passengerName).toBe(bookingData.passengerName);
      expect(res.body.booking.pickupLocation).toBe(bookingData.pickupLocation);
      expect(res.body.booking.destination).toBe(bookingData.destination);
      expect(res.body.booking.status).toBe('confirmed');
    });

    it('should return 400 if passengerName is missing', async () => {
      const bookingData = {
        pickupLocation: 'Centre',
        destination: 'Airport'
      };
      const res = await request(app)
        .post('/api/taxis/book')
        .send(bookingData);
      
      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should return 400 if pickupLocation is missing', async () => {
      const bookingData = {
        passengerName: 'John',
        destination: 'Airport'
      };
      const res = await request(app)
        .post('/api/taxis/book')
        .send(bookingData);
      
      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should return 400 if destination is missing', async () => {
      const bookingData = {
        passengerName: 'John',
        pickupLocation: 'Centre'
      };
      const res = await request(app)
        .post('/api/taxis/book')
        .send(bookingData);
      
      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('GET /api/taxis/bookings', () => {
    it('should return list of bookings', async () => {
      const res = await request(app).get('/api/taxis/bookings');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('bookings');
      expect(Array.isArray(res.body.bookings)).toBe(true);
    });

    it('should have valid booking structure', async () => {
      // First create a booking
      await request(app)
        .post('/api/taxis/book')
        .send({
          passengerName: 'Test User',
          pickupLocation: 'Test Location',
          destination: 'Test Destination'
        });

      // Then fetch bookings
      const res = await request(app).get('/api/taxis/bookings');
      const booking = res.body.bookings[0];
      expect(booking).toHaveProperty('id');
      expect(booking).toHaveProperty('passengerName');
      expect(booking).toHaveProperty('pickupLocation');
      expect(booking).toHaveProperty('destination');
      expect(booking).toHaveProperty('status');
      expect(booking).toHaveProperty('createdAt');
    });
  });
});
