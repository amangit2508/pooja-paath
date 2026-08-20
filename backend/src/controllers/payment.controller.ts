import { Request, Response } from 'express';
import { prisma } from '../config/db';
import crypto from 'crypto';
import { BookingStatus, PaymentStatus } from '@prisma/client';

export const verifyPaymentSignature = async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_secret')
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }

    // Update payment and booking
    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId: razorpay_order_id },
    });

    if (!payment) return res.status(404).json({ success: false, message: 'Payment record not found' });

    await prisma.$transaction([
      prisma.payment.update({
        where: { id: payment.id },
        data: {
          razorpayPayId: razorpay_payment_id,
          razorpaySign: razorpay_signature,
          status: PaymentStatus.SUCCESS,
        },
      }),
      prisma.booking.update({
        where: { id: payment.bookingId },
        data: {
          status: BookingStatus.CONFIRMED,
        },
      }),
    ]);

    return res.json({ success: true, message: 'Payment verified and booking confirmed!' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};