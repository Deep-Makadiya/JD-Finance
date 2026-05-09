export interface Client {
    id: string;
    name: string;
    fatherName?: string;
    phone: string;
    altPhone?: string;
    email?: string;
    address: string;
    govtId?: string; // Aadhaar or PAN
    photoUrl?: string; // We might just store base64 or URL
    createdAt: string;
}

export interface Loan {
    id: string;
    clientId: string;
    amount: number;
    rate: number; // Percentage
    startDate: string;
    endDate?: string; // Optional
    type: 'DAILY' | 'EMI';
    status: 'ACTIVE' | 'COMPLETED' | 'OVERDUE';
    mortgage?: string;
    collateralDocs?: string[];

    // Client Snapshot (auto-filled)
    clientName?: string;
    clientPhone?: string;
    clientAddress?: string;

    // EMI Specifics
    emiTotalAmount?: number; // Principal + Interest
    emiMonthlyAmount?: number;
    emiCount?: number;
}

export interface Repayment {
    id: string;
    loanId: string;
    date: string;
    amount: number;
    type: 'CASH' | 'BANK' | 'UPI';
}
