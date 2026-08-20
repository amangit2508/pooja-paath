import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { prisma } from '../config/db';
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_secret',
});

export const createBooking = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const {
      pujaId,
      pujaType,
      bookingDate,
      timeSlot,
      yajmanName,
      gotra,
      devoteePhone,
      specialNotes,
    } = req.body;

    const puja = await prisma.puja.findUnique({ where: { id: pujaId } });
    if (!puja) return res.status(404).json({ success: false, message: 'Selected Puja unavailable' });

    // Financial Breakdown (18% GST Compliance)
    const basePrice = puja.basePrice;
    const platformFee = 99.0;
    const gstAmount = Math.round((basePrice + platformFee) * 0.18 * 100) / 100;
    const totalAmount = Math.round((basePrice + platformFee + gstAmount) * 100) / 100;

    const bookingNumber = `BK-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    // Create Razorpay Order
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(totalAmount * 100), // in paise
      currency: 'INR',
      receipt: bookingNumber,
    });

    const booking = await prisma.$transaction(async (tx) => {
      const createdBooking = await tx.booking.create({
        data: {
          bookingNumber,
          userId,
          pujaId,
          pujaType,
          bookingDate: new Date(bookingDate),
          timeSlot,
          yajmanName,
          gotra: gotra || 'Kashyap',
          devoteePhone,
          specialNotes,
          basePrice,
          platformFee,
          gstAmount,
          totalAmount,
        },
      });

      await tx.payment.create({
        data: {
          bookingId: createdBooking.id,
          razorpayOrderId: razorpayOrder.id,
          amount: totalAmount,
          currency: 'INR',
        },
      });

      return createdBooking;
    });

    return res.status(201).json({
      success: true,
      data: {
        bookingId: booking.id,
        bookingNumber: booking.bookingNumber,
        totalAmount,
        razorpayOrderId: razorpayOrder.id,
        razorpayKeyId: process.env.RAZORPAY_KEY_ID,
      },
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getDevoteeBookings = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: {
        puja: { include: { temple: true } },
        pandit: { include: { user: true } },
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ success: true, data: bookings });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};