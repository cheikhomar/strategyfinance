export type TransactionStatus = 'pending' | 'completed' | 'failed';

export interface Transaction {
  id?: number;
  fromUserId: number;
  toUserId: number;
  amount: number;
  date: Date;
  status: TransactionStatus;
  description?: string;
}
