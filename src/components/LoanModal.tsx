import React, { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';
import Modal from './Modal';
import { format } from 'date-fns';
import { useStore } from '../store/useStore';
import type { Client } from '../types';

interface LoanModalProps {
    isOpen: boolean;
    onClose: () => void;
    client: Client;
}

const LoanModal = ({ isOpen, onClose, client }: LoanModalProps) => {
    const { addLoan } = useStore();
    const [loanForm, setLoanForm] = useState({
        amount: '',
        rate: '',
        startDate: format(new Date(), 'yyyy-MM-dd'),
        duration: '',
        type: 'DAILY' as 'DAILY' | 'EMI',
        mortgage: '',
    });

    // EMI Calculation Preview
    const emiPreview = useMemo(() => {
        if (loanForm.type !== 'EMI' || !loanForm.amount || !loanForm.rate || !loanForm.duration) return null;

        const principal = parseFloat(loanForm.amount);
        const count = parseInt(loanForm.duration);
        const monthlyPrincipal = principal / count;
        const monthlyInterest = principal * (parseFloat(loanForm.rate) / 100);
        const emiAmount = monthlyPrincipal + monthlyInterest;

        return {
            monthlyPrincipal,
            monthlyInterest,
            emiAmount,
            totalAmount: emiAmount * count
        };
    }, [loanForm]);

    const handleLoanSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!client) return;

        const amount = parseFloat(loanForm.amount);
        const duration = parseInt(loanForm.duration);

        addLoan({
            id: crypto.randomUUID(),
            clientId: client.id,
            amount: amount,
            rate: parseFloat(loanForm.rate),
            startDate: loanForm.startDate,
            type: loanForm.type,
            status: 'ACTIVE',
            mortgage: loanForm.mortgage,

            // Client Snapshot
            clientName: client.name,
            clientPhone: client.phone,
            clientAddress: client.address,

            ...(loanForm.type === 'EMI' && emiPreview ? {
                emiCount: duration,
                emiMonthlyAmount: emiPreview.emiAmount,
                emiTotalAmount: emiPreview.totalAmount
            } : {})
        });

        onClose();
        // Reset form
        setLoanForm({
            amount: '',
            rate: '',
            startDate: format(new Date(), 'yyyy-MM-dd'),
            duration: '',
            type: 'DAILY',
            mortgage: '',
        });
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Give Loan to ${client.name}`}
        >
            <form onSubmit={handleLoanSubmit} className="space-y-4">
                {/* Client Verification Section */}
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mb-4">
                    <h4 className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Borrower Details (Auto-Filled)
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-gray-400 block text-xs">Name</span>
                            <span className="font-medium text-gray-900">{client.name}</span>
                        </div>
                        <div>
                            <span className="text-gray-400 block text-xs">Phone</span>
                            <span className="font-medium text-gray-900">{client.phone}</span>
                        </div>
                        <div className="col-span-2">
                            <span className="text-gray-400 block text-xs">Address</span>
                            <span className="font-medium text-gray-900 truncate">{client.address}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Loan Type</label>
                        <select
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={loanForm.type}
                            onChange={(e) => setLoanForm({ ...loanForm, type: e.target.value as 'DAILY' | 'EMI' })}
                        >
                            <option value="DAILY">Daily Interest</option>
                            <option value="EMI">Monthly EMI</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input
                            type="date"
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500"
                            value={loanForm.startDate}
                            onChange={(e) => setLoanForm({ ...loanForm, startDate: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Principal Amount (₹)</label>
                    <input
                        type="number"
                        required
                        placeholder="10000"
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-lg"
                        value={loanForm.amount}
                        onChange={(e) => setLoanForm({ ...loanForm, amount: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Interest Rate {loanForm.type === 'EMI' ? '(% Monthly)' : '(% Monthly)'}
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            required
                            placeholder="2.0"
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={loanForm.rate}
                            onChange={(e) => setLoanForm({ ...loanForm, rate: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Duration ({loanForm.type === 'EMI' ? 'Months' : 'Days - Optional'})
                        </label>
                        <input
                            type="number"
                            placeholder={loanForm.type === 'EMI' ? "12" : "30"}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={loanForm.duration}
                            onChange={(e) => setLoanForm({ ...loanForm, duration: e.target.value })}
                            required={loanForm.type === 'EMI'}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mortgage / Collateral</label>
                    <textarea
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={2}
                        placeholder="Gold, Documents, etc..."
                        value={loanForm.mortgage}
                        onChange={(e) => setLoanForm({ ...loanForm, mortgage: e.target.value })}
                    />
                </div>

                {loanForm.type === 'EMI' && emiPreview && (
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                        <h4 className="text-sm font-bold text-purple-900 mb-2 flex items-center gap-2">
                            <Calculator size={16} /> EMI Preview
                        </h4>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-purple-700">Monthly EMI:</span>
                            <span className="font-bold text-purple-900">₹ {Math.round(emiPreview.emiAmount).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs text-purple-600 mb-2 border-b border-purple-200 pb-2">
                            <span>(Principal: {Math.round(emiPreview.monthlyPrincipal)} + Interest: {Math.round(emiPreview.monthlyInterest)})</span>
                        </div>
                        <div className="flex justify-between text-sm font-medium">
                            <span className="text-purple-700">Total Amount:</span>
                            <span className="text-purple-900">₹ {Math.round(emiPreview.totalAmount).toLocaleString()}</span>
                        </div>
                    </div>
                )}

                <div className="flex gap-3 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2 text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors font-medium"
                    >
                        Grant Loan
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default LoanModal;
