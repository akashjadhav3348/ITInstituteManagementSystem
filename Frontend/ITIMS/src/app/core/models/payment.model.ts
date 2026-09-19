export interface Payment {
  id: string;
  feeScheduleId: string;
  enrollmentId: string;
  studentId: string;
  amountPaid: number;
  paymentMethod: 'Cash' | 'Card' | 'BankTransfer' | 'Cheque' | 'Online';
  transactionReference: string;
  receiptNumber: string;
  paymentDate: Date;
  status: 'Pending' | 'Completed' | 'Failed' | 'Refunded';
  remarks: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FeeSchedule {
  id: string;
  enrollmentId: string;
  title: string;
  dueDate: Date;
  amount: number;
  discountAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  status: 'Pending' | 'Partial' | 'Paid' | 'Overdue';
  createdAt: Date;
  updatedAt: Date;
}