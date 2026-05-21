import express from 'express';
import { getAvailableTaxis, bookTaxi, getBookings } from '../controllers/taxiController.js';

const router = express.Router();

router.get('/', getAvailableTaxis);
router.post('/book', bookTaxi);
router.get('/bookings', getBookings);

export default router;
