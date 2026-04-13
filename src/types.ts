export type AccountStatus = 'Active' | 'Closed' | 'Frozen';
export type FundStatus = 'Available' | 'Restricted' | 'Overdrawn';
export type TransactionType = 'AP' | 'PO' | 'JE' | 'AR' | 'PAY';

export interface Account {
  accountNumber: string;
  accountName: string;
  type: string;
  subtype: string;
  status: AccountStatus;
  fundStatus: FundStatus;
}

export interface Transaction {
  id: string;
  date: string;
  referenceNumber: string;
  lineNumber: number;
  glLineNumber: string;
  transactionCode: string;
  userBatch: string;
  postingNumber: string;
  amount: number;
  vendor?: string;
  description: string;
  entryName: string;
  invoiceNumber?: string;
  checkNumber?: string;
  type: TransactionType;
}

export interface SearchFilters {
  accountNumber?: string;
  postingNumber?: string;
  userBatchNumber?: string;
  referenceNumber?: string;
  startDate?: Date;
  endDate?: Date;
}
