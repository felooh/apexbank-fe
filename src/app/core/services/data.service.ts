// src/app/core/services/data.service.ts
import { Injectable } from '@angular/core';
import { Account, AccountDetail, Transaction } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class DataService {

  readonly accounts: Account[] = [
    {
      id: 'acc-1',
      name: 'Main Checking',
      type: 'Checking',
      number: '4521',
      balance: 12_430.50,
      currency: 'USD',
      color: '#3b82f6',
    },
    {
      id: 'acc-2',
      name: 'High-Yield Savings',
      type: 'Savings',
      number: '9834',
      balance: 31_820.00,
      currency: 'USD',
      color: '#10b981',
    },
    {
      id: 'acc-3',
      name: 'Rewards Credit',
      type: 'Credit',
      number: '0192',
      balance: -2_340.00,
      currency: 'USD',
      color: '#f59e0b',
    },
  ];

  readonly transactions: Transaction[] = [
    { id: 't-01', date: new Date('2026-02-19'), merchant: 'Whole Foods',       description: 'Grocery shopping',      amount: 134.20, type: 'debit',  category: 'Food',          accountId: 'acc-1', status: 'Completed' },
    { id: 't-02', date: new Date('2026-02-19'), merchant: 'Employer Inc.',     description: 'February salary',       amount: 3400.00, type: 'credit', category: 'Income',       accountId: 'acc-1', status: 'Completed' },
    { id: 't-03', date: new Date('2026-02-18'), merchant: 'Netflix',           description: 'Monthly subscription',  amount: 15.99,  type: 'debit',  category: 'Entertainment', accountId: 'acc-3', status: 'Completed' },
    { id: 't-04', date: new Date('2026-02-18'), merchant: 'Uber',              description: 'Ride to airport',       amount: 42.50,  type: 'debit',  category: 'Transport',     accountId: 'acc-3', status: 'Completed' },
    { id: 't-05', date: new Date('2026-02-17'), merchant: 'Amazon',            description: 'Online order',          amount: 89.99,  type: 'debit',  category: 'Shopping',      accountId: 'acc-1', status: 'Completed' },
    { id: 't-06', date: new Date('2026-02-17'), merchant: 'City Electric Co.', description: 'Monthly power bill',    amount: 112.00, type: 'debit',  category: 'Utilities',     accountId: 'acc-1', status: 'Completed' },
    { id: 't-07', date: new Date('2026-02-16'), merchant: 'The Rustic Table',  description: 'Dinner',                amount: 67.30,  type: 'debit',  category: 'Food',          accountId: 'acc-3', status: 'Completed' },
    { id: 't-08', date: new Date('2026-02-16'), merchant: 'Apex Bank',         description: 'Transfer to savings',   amount: 500.00, type: 'credit', category: 'Transfer',      accountId: 'acc-2', status: 'Completed' },
    { id: 't-09', date: new Date('2026-02-15'), merchant: 'City Medical',      description: 'Doctor visit',          amount: 45.00,  type: 'debit',  category: 'Health',        accountId: 'acc-1', status: 'Pending'   },
    { id: 't-10', date: new Date('2026-02-14'), merchant: 'Client Corp',       description: 'Freelance payment',     amount: 800.00, type: 'credit', category: 'Income',        accountId: 'acc-1', status: 'Completed' },
    { id: 't-11', date: new Date('2026-02-13'), merchant: 'FitLife Club',      description: 'Gym membership',        amount: 49.99,  type: 'debit',  category: 'Health',        accountId: 'acc-3', status: 'Failed'    },
    { id: 't-12', date: new Date('2026-02-12'), merchant: 'Blue Bottle Coffee',description: 'Coffee',                amount: 6.50,   type: 'debit',  category: 'Food',          accountId: 'acc-1', status: 'Completed' },
    { id: 't-13', date: new Date('2026-02-11'), merchant: 'Spotify',           description: 'Music subscription',    amount: 9.99,   type: 'debit',  category: 'Entertainment', accountId: 'acc-3', status: 'Completed' },
    { id: 't-14', date: new Date('2026-02-10'), merchant: 'Shell Gas',         description: 'Fuel',                  amount: 58.40,  type: 'debit',  category: 'Transport',     accountId: 'acc-1', status: 'Completed' },
    { id: 't-15', date: new Date('2026-02-09'), merchant: 'ZARA',              description: 'Clothing',              amount: 210.00, type: 'debit',  category: 'Shopping',      accountId: 'acc-3', status: 'Completed' },
  ];

    readonly  accountz: AccountDetail[] = [
    {
      id: '1',
      accountNumber: '4521789012345678',
      type: 'Checking',
      balance: 12430.50,
      availableBalance: 12280.50,
      currency: 'USD',
      interestRate: 0.01,
      openedDate: 'Mar 2019',
      status: 'Active',
    },
    {
      id: '2',
      accountNumber: '4521789098765432',
      type: 'Savings',
      balance: 31820.00,
      availableBalance: 31820.00,
      currency: 'USD',
      interestRate: 4.50,
      openedDate: 'Jun 2020',
      status: 'Active',
    },
    {
      id: '3',
      accountNumber: '4521789055550123',
      type: 'Credit',
      balance: 4000.00,
      availableBalance: 6000.00,
      currency: 'USD',
      interestRate: 19.99,
      openedDate: 'Jan 2022',
      status: 'Active',
    },
  ];

  get totalAssets(): number {
    return this.accounts
      .filter(a => a.type !== 'Credit')
      .reduce((sum, a) => sum + a.balance, 0);
  }

  get totalCredit(): number {
    return this.accounts
      .filter(a => a.type === 'Credit')
      .reduce((sum, a) => sum + a.balance, 0);
  }


  getAccount(id: string): Account | undefined {
    return this.accounts.find(a => a.id === id);
  }

  getTransactionsForAccount(accountId: string): Transaction[] {
    return this.transactions.filter(t => t.accountId === accountId);
  }

  get totalBalance(): number {
    return this.accounts.reduce((sum, a) => sum + a.balance, 0);
  }

  get monthlyIncome(): number {
    return this.transactions
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get monthlySpend(): number {
    return this.transactions
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);
  }
}
