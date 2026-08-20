import { Router } from 'express';
import { requestOTP, verifyOTP } from '../controllers/auth.controller';
import { listPujas, getPujaDetails } from '../controllers/puja.controller';
import { createBooking, getDevoteeBookings } from '../controllers/booking.controller';
import { verifyPaymentSignature } from '../controllers/payment.controller';
import { submitKYC, getPanditBookings, updateBookingStatus } from '../controllers/pandit.controller';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

// Auth Endpoints
router.post('/auth/otp/request', requestOTP);
router.post('/auth/otp/verify', verifyOTP);

// Catalog Endpoints
router.get('/pujas', listPujas);
router.get('/pujas/:id', getPujaDetails);

// Booking & Payment
router.post('/bookings/create', authenticateJWT, createBooking);
router.get('/bookings/my', authenticateJWT, getDevoteeBookings);
router.post('/payments/verify', verifyPaymentSignature);

// Pandit Operations
router.post('/pandits/kyc', authenticateJWT, submitKYC);
router.get('/pandits/bookings', authenticateJWT, requireRole([Role.PANDIT, Role.ADMIN]), getPanditBookings);
router.patch('/pandits/bookings/:bookingId', authenticateJWT, requireRole([Role.PANDIT, Role.ADMIN]), updateBookingStatus);

export default router;