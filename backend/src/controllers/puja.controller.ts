import { Request, Response } from 'express';
import { prisma } from '../config/db';

export const listPujas = async (req: Request, res: Response) => {
  try {
    const { category, city, search } = req.query;

    const whereClause: any = {};
    if (category) whereClause.category = String(category);
    if (city) {
      whereClause.temple = {
        city: { contains: String(city), mode: 'insensitive' },
      };
    }
    if (search) {
      whereClause.OR = [
        { name: { contains: String(search), mode: 'insensitive' } },
        { description: { contains: String(search), mode: 'insensitive' } },
      ];
    }

    const pujas = await prisma.puja.findMany({
      where: whereClause,
      include: { temple: true },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({ success: true, data: pujas });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getPujaDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const puja = await prisma.puja.findUnique({
      where: { id },
      include: { temple: true },
    });

    if (!puja) return res.status(404).json({ success: false, message: 'Puja not found' });
    return res.json({ success: true, data: puja });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};