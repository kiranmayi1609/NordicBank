
export interface Account {
  accountId: number;
  userId: number;
  accountNumber: string;
  balance: number;
  currency: string;
  createdAt: string;
}

export interface Transaction {
  transactionId: number;
  accountId: number;
  amount: number;
  transactionType: string;
  description: string | null;
  createdAt: string;
}
