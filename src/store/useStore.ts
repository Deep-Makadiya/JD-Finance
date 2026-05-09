import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Client, Loan, Repayment } from '../types';

interface AppState {
    clients: Client[];
    loans: Loan[];
    repayments: Repayment[];

    addClient: (client: Client) => void;
    updateClient: (id: string, updates: Partial<Client>) => void;

    addLoan: (loan: Loan) => void;
    updateLoan: (id: string, updates: Partial<Loan>) => void;

    addRepayment: (repayment: Repayment) => void;
}

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            clients: [],
            loans: [],
            repayments: [],

            addClient: (client) => set((state) => ({ clients: [...state.clients, client] })),
            updateClient: (id, updates) => set((state) => ({
                clients: state.clients.map((c) => (c.id === id ? { ...c, ...updates } : c)),
            })),

            addLoan: (loan) => set((state) => ({ loans: [...state.loans, loan] })),
            updateLoan: (id, updates) => set((state) => ({
                loans: state.loans.map((l) => (l.id === id ? { ...l, ...updates } : l)),
            })),

            addRepayment: (repayment) => set((state) => ({ repayments: [...state.repayments, repayment] })),
        }),
        {
            name: 'jd-finance-storage',
        }
    )
);
