import { Account, Transaction, TransactionType } from '../types';

export const mockAccounts: Account[] = [
  {
    accountNumber: '1000-001',
    accountName: 'General Operating Fund',
    type: 'Asset',
    subtype: 'Cash',
    status: 'Active',
    fundStatus: 'Available',
  },
  {
    accountNumber: '2000-005',
    accountName: 'Accounts Payable - Vendors',
    type: 'Liability',
    subtype: 'Current Liability',
    status: 'Active',
    fundStatus: 'Available',
  },
  {
    accountNumber: '5000-100',
    accountName: 'Office Supplies Expense',
    type: 'Expense',
    subtype: 'Operating Expense',
    status: 'Active',
    fundStatus: 'Restricted',
  },
];

const transactionTypes: TransactionType[] = ['AP', 'PO', 'JE', 'AR', 'PAY'];
const vendors = ['Staples', 'Amazon Business', 'City Utilities', 'Global Logistics', 'Tech Solutions Inc'];
const descriptions = [
  'Monthly Office Supplies',
  'Cloud Hosting Services',
  'Utility Bill - March',
  'Consulting Fees',
  'Hardware Upgrade',
  'Travel Reimbursement',
];

export const generateMockTransactions = (accountNumber: string, count: number = 25): Transaction[] => {
  return Array.from({ length: count }, (_, i) => {
    const type = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 90));

    return {
      id: `tx-${i}-${accountNumber}`,
      date: date.toISOString().split('T')[0],
      referenceNumber: `REF-${10000 + i}`,
      lineNumber: i + 1,
      glLineNumber: `GL-${20000 + i}`,
      transactionCode: type === 'AP' ? 'VOUCH' : type === 'PO' ? 'ORD' : 'JRNL',
      userBatch: `BATCH-${500 + Math.floor(i / 5)}`,
      postingNumber: `POST-${8000 + i}`,
      amount: (Math.random() * 5000 + 50).toFixed(2) as any * (Math.random() > 0.5 ? 1 : -1),
      vendor: type === 'AP' || type === 'PO' ? vendors[Math.floor(Math.random() * vendors.length)] : undefined,
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      entryName: 'System Admin',
      invoiceNumber: type === 'AP' ? `INV-${30000 + i}` : undefined,
      checkNumber: type === 'PAY' ? `CHK-${40000 + i}` : undefined,
      type,
    };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
