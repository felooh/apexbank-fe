// src/app/shared/models/index.ts

export interface Account {
  id: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Credit';
  number: string;
  balance: number;
  currency: string;
  color: string;
}

export interface Transaction {
  id: string;
  date: Date;
  description: string;
  merchant: string;
  amount: number;
  type: 'credit' | 'debit';
  category: 'Food' | 'Shopping' | 'Transport' | 'Utilities' | 'Income' | 'Entertainment' | 'Health' | 'Transfer';
  accountId: string;
  status: 'Completed' | 'Pending' | 'Failed';
}


export interface AccountDetail {
  id: string;
  accountNumber: string;
  type: 'Checking' | 'Savings' | 'Credit';
  balance: number;
  availableBalance: number;
  currency: string;
  interestRate: number;
  openedDate: string;
  status: 'Active' | 'Frozen';
}