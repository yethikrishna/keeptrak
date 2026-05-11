export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail?: string;
  amount: number;
  status: 'PENDING' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  dueDate: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  amount: number;
  description?: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface Contract {
  id: string;
  clientName: string;
  clientEmail?: string;
  terms: string;
  value?: number;
  startDate: string;
  endDate?: string;
  status: 'ACTIVE' | 'EXPIRED' | 'TERMINATED';
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface DashboardStats {
  financial: {
    totalIncome: number;
    totalExpenses: number;
    netProfit: number;
  };
  invoices: {
    total: number;
    paid: number;
    pending: number;
    overdue: number;
    totalAmount: number;
    paidAmount: number;
  };
  contracts: {
    total: number;
    active: number;
  };
  recentActivity: {
    recentTransactions: Transaction[];
    recentInvoices: Invoice[];
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}