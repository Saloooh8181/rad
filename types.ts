
export enum TransactionType {
  RECHARGE = 'شحن رصيد',
  TRANSFER_SENT = 'تحويل صادر',
  TRANSFER_RECEIVED = 'تحويل وارد',
  PACKAGE_PURCHASE = 'شراء باقة',
  MOBILE_RECHARGE = 'رصيد اتصال'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string;
  reference?: string;
  status: 'pending' | 'completed' | 'failed';
  details?: string;
}

export interface User {
  id: string;
  fullName: string;
  phone: string;
  accountNumber: string;
  balance: number;
}

export interface InternetPackage {
  id: string;
  name: string;
  price: number;
  duration: string;
  data: string;
}
