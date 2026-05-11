import { Router } from 'express';
import { z } from 'zod';
import prisma from '../lib/prisma';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

const contractSchema = z.object({
  clientName: z.string(),
  clientEmail: z.string().email().optional(),
  terms: z.string(),
  value: z.number().positive().optional(),
  startDate: z.string().transform((str) => new Date(str)),
  endDate: z.string().transform((str) => new Date(str)).optional().nullable(),
  status: z.enum(['ACTIVE', 'EXPIRED', 'TERMINATED']).optional(),
});

router.use(authMiddleware);

router.get('/', async (req: AuthRequest, res) => {
  try {
    const contracts = await prisma.contract.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
    });
    res.json(contracts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req: AuthRequest, res) => {
  try {
    const contract = await prisma.contract.findFirst({
      where: { id: req.params.id, userId: req.userId },
    });
    if (!contract) {
      return res.status(404).json({ message: 'Contract not found' });
    }
    res.json(contract);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', async (req: AuthRequest, res) => {
  try {
    const data = contractSchema.parse(req.body);
    const contract = await prisma.contract.create({
      data: { ...data, userId: req.userId! },
    });
    res.status(201).json(contract);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Invalid input', errors: error.errors });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', async (req: AuthRequest, res) => {
  try {
    const data = contractSchema.partial().parse(req.body);
    const contract = await prisma.contract.updateMany({
      where: { id: req.params.id, userId: req.userId },
      data,
    });
    if (contract.count === 0) {
      return res.status(404).json({ message: 'Contract not found' });
    }
    const updated = await prisma.contract.findFirst({
      where: { id: req.params.id, userId: req.userId },
    });
    res.json(updated);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Invalid input', errors: error.errors });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', async (req: AuthRequest, res) => {
  try {
    const contract = await prisma.contract.deleteMany({
      where: { id: req.params.id, userId: req.userId },
    });
    if (contract.count === 0) {
      return res.status(404).json({ message: 'Contract not found' });
    }
    res.json({ message: 'Contract deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;