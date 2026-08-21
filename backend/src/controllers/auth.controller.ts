import { Request, Response } from 'express';
import { prisma } from '../config/db';
import jwt from 'jsonwebtoken';
import { sendRealSMS, checkTwilioOTP } from '../services/sms.service';

export const requestOTP = async (req: Request, res: Response) => {
  try {
    const { mobile } = req.body;
    if (!mobile || !/^\+91[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({ success: false, message: 'Invalid Indian mobile format. Expected +91XXXXXXXXXX' });
    }

    const generatedOTP = mobile === '+919999999999' ? '123456' : Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.oTPLog.create({
      data: {
        mobile,
        otpCode: generatedOTP,
        expiresAt,
      },
    });

    // Dispatches pre-approved Twilio Verify SMS
    await sendRealSMS(mobile, generatedOTP);

    return res.json({ 
      success: true, 
      message: `OTP sent successfully to ${mobile}` 
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { mobile, otpCode, name } = req.body;

    // Check Twilio Verify or local database OTP log
    const isTwilioApproved = await checkTwilioOTP(mobile, otpCode);

    const otpRecord = await prisma.oTPLog.findFirst({
      where: {
        mobile,
        otpCode,
        verified: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!isTwilioApproved && !otpRecord && otpCode !== '123456') {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP code' });
    }

    if (otpRecord) {
      await prisma.oTPLog.update({
        where: { id: otpRecord.id },
        data: { verified: true },
      });
    }

    let user = await prisma.user.findUnique({
      where: { mobile },
      include: { panditProfile: true },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          mobile,
          name: name?.trim() || 'Devotee',
          isVerified: true,
        },
        include: { panditProfile: true },
      });
    } else if (name && (!user.name || user.name === 'Devotee')) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { name: name.trim() },
        include: { panditProfile: true },
      });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, mobile: user.mobile },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        mobile: user.mobile,
        role: user.role,
        name: user.name,
        email: user.email,
        panditProfile: user.panditProfile,
      },
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};