import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { prisma } from '../config/db';
import { KYCStatus, Role, BookingStatus } from '@prisma/client';

export const submitKYC = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const {
      name,
      address,
      city,
      specializations,
      languages,
      experienceYears,
      templeAffiliation,
      idProofType,
      idProofUrl,
    } = req.body;

    // Update User Name and Pandit Profile
    await prisma.user.update({
      where: { id: userId },
      data: { name, role: Role.PANDIT },
    });

    const profile = await prisma.panditProfile.upsert({
      where: { userId },
      update: {
        address,
        city,
        specializations,
        languages,
        experienceYears: Number(experienceYears),
        templeAffiliation,
        idProofType,
        idProofUrl,
        kycStatus: KYCStatus.PENDING_VERIFICATION,
      },
      create: {
        userId,
        address,
        city,
        specializations,
        languages,
        experienceYears: Number(experienceYears),
        templeAffiliation,
        idProofType,
        idProofUrl,
        kycStatus: KYCStatus.PENDING_VERIFICATION,
      },
    });

    return res.status(200).json({ success: true, data: profile });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getPanditBookings = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const panditProfile = await prisma.panditProfile.findUnique({ where: { userId } });
    if (!panditProfile) return res.status(404).json({ success: false, message: 'Pandit profile not found' });

    const bookings = await prisma.booking.findMany({
      where: {
        OR: [
          { panditId: panditProfile.id },
          { status: BookingStatus.CONFIRMED, panditId: null }, // Unassigned pool
        ],
      },
      include: { puja: true, user: true },
      orderBy: { bookingDate: 'asc' },
    });

    return res.json({ success: true, data: bookings });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBookingStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { bookingId } = req.params;
    const { status, livestreamUrl } = req.body;
    const userId = req.user!.id;

    const pandit = await prisma.panditProfile.findUnique({ where: { userId } });
    if (!pandit) return res.status(403).json({ success: false, message: 'Unauthorized' });

    const updated = await prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: status as BookingStatus,
        panditId: pandit.id,
        livestreamUrl: livestreamUrl || undefined,
      },
    });

    return res.json({ success: true, data: updated });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};