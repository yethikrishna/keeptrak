import { Router } from 'express';
import prisma from '../lib/prisma';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/stats', async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;

    // Get total income and expenses
    const transactions = await prisma.transaction.findMany({
      where: { userId },
    });

    const totalIncome = transactions
      .filter((t) => t.type === 'INCOME')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0);

    // Get invoice stats
    const invoices = await prisma.invoice.findMany({
      where: { userId },
    });

    const totalInvoices = invoices.length;
    const paidInvoices = invoices.filter((i) => i.status === 'PAID').length;
    const pendingInvoices = invoices.filter((i) => i.status === 'PENDING').length;
    const overdueInvoices = invoices.filter((i) => i.status === 'OVERDUE').length;

    const totalInvoiceAmount = invoices.reduce((sum, i) => sum + i.amount, 0);
    const paidInvoiceAmount = invoices
      .filter((i) => i.status === 'PAID')
      .reduce((sum, i) => sum + i.amount, 0);

    // Get contract stats
    const contracts = await prisma.contract.findMany({
      where: { userId },
    });

    const activeContracts = contracts.filter((c) => c.status === 'ACTIVE').length;

    res.json({
      financial: {
        totalIncome,
        totalExpenses,
        netProfit: totalIncome - totalExpenses,
      },
      invoices: {
        total: totalInvoices,
        paid: paidInvoices,
        pending: pendingInvoices,
        overdue: overdueInvoices,
        totalAmount: totalInvoiceAmount,
        paidAmount: paidInvoiceAmount,
      },
      contracts: {
        total: contracts.length,
        active: activeContracts,
      },
      recentActivity: {
        recentTransactions: transactions.slice(0, 5),
        recentInvoices: invoices.slice(0, 5),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;