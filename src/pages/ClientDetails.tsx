import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Phone, MapPin, ArrowLeft, Plus, Calendar, Download, Mail, FileText, Smartphone, User
} from 'lucide-react';
import { useStore } from '../store/useStore';
import LoanModal from '../components/LoanModal';
import { format, differenceInDays } from 'date-fns';
import { clsx } from 'clsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Loan } from '../types';

const ClientDetails = () => {
    const { clientId } = useParams();
    const navigate = useNavigate();
    const { clients, loans } = useStore();

    const client = clients.find(c => c.id === clientId);
    const clientLoans = loans.filter(l => l.clientId === clientId);

    const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);

    const calculateDailyInterest = (loan: Loan) => {
        if (loan.type !== 'DAILY' || loan.status !== 'ACTIVE') return 0;
        const days = differenceInDays(new Date(), new Date(loan.startDate));
        const monthlyInterest = loan.amount * (loan.rate / 100);
        const dailyInterest = monthlyInterest / 30;
        return Math.round(dailyInterest * days);
    };

    const generatePDF = () => {
        if (!client) return;
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.text("JD Finance", 14, 20);
        doc.setFontSize(10);
        doc.text("Trusted Finance, Clear Records", 14, 26);
        doc.line(14, 30, 196, 30);

        // Client Info
        doc.setFontSize(14);
        doc.text(`Client Report: ${client.name}`, 14, 40);
        doc.setFontSize(10);
        doc.text(`Phone: ${client.phone}`, 14, 46);
        doc.text(`Address: ${client.address}`, 14, 52);

        // Loans Table
        const tableData = clientLoans.map(loan => {
            const interest = loan.type === 'DAILY' ? calculateDailyInterest(loan) : 0;
            const totalDue = loan.amount + interest;

            return [
                format(new Date(loan.startDate), 'dd MMM yyyy'),
                loan.type,
                `Rs. ${loan.amount}`,
                `${loan.rate}%`,
                loan.type === 'DAILY' ? `Rs. ${interest}` : '-',
                loan.type === 'DAILY' ? `Rs. ${totalDue}` : `EMI Rs. ${Math.round(loan.emiMonthlyAmount || 0)}`,
                loan.status
            ];
        });

        autoTable(doc, {
            startY: 60,
            head: [['Date', 'Type', 'Principal', 'Rate', 'Interest (Accr.)', 'Total/EMI', 'Status']],
            body: tableData,
        });

        doc.save(`${client.name}_Report.pdf`);
    };

    if (!client) return <div className="p-8">Client not found</div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/clients')}
                        className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
                        <p className="text-gray-500 text-sm">Client Details & Loans</p>
                    </div>
                </div>
                <button
                    onClick={generatePDF}
                    className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors shadow-lg"
                >
                    <Download size={18} />
                    Download Report
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-2xl font-bold">
                            {client.photoUrl ? (
                                <img src={client.photoUrl} alt={client.name} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                client.name.charAt(0).toUpperCase()
                            )}
                        </div>
                        <div>
                            <p className="font-bold text-lg text-gray-900">{client.name}</p>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Active
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 text-gray-600">
                                <Phone size={18} className="text-gray-400" />
                                <span>{client.phone}</span>
                            </div>
                            {client.altPhone && (
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Smartphone size={18} className="text-gray-400" />
                                    <span>{client.altPhone}</span>
                                </div>
                            )}
                        </div>

                        {client.fatherName && (
                            <div className="flex items-center gap-3 text-gray-600">
                                <User size={18} className="text-gray-400" />
                                <span className="text-sm">Father/Spouse: <span className="font-medium text-gray-900">{client.fatherName}</span></span>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {client.email && (
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Mail size={18} className="text-gray-400" />
                                    <span>{client.email}</span>
                                </div>
                            )}
                            {client.govtId && (
                                <div className="flex items-center gap-3 text-gray-600">
                                    <FileText size={18} className="text-gray-400" />
                                    <span className="font-mono bg-gray-50 px-2 py-0.5 rounded text-gray-700 text-sm border border-gray-100">{client.govtId}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex items-start gap-3 text-gray-600 border-t border-gray-50 pt-4">
                            <MapPin size={18} className="text-gray-400 mt-1" />
                            <span>{client.address}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <Calendar size={18} className="text-gray-400" />
                            <span>Joined {format(new Date(client.createdAt), 'MMM d, yyyy')}</span>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="bg-brand-600 text-white rounded-xl p-6 shadow-lg shadow-brand-200">
                            <p className="text-brand-100 font-medium mb-1">Total Active Loans</p>
                            <h3 className="text-3xl font-bold">
                                ₹ {clientLoans.reduce((sum, loan) => sum + (loan.status === 'ACTIVE' ? loan.amount : 0), 0).toLocaleString()}
                            </h3>
                        </div>
                        <button
                            onClick={() => setIsLoanModalOpen(true)}
                            className="flex flex-col items-center justify-center gap-2 bg-white border-2 border-dashed border-gray-300 rounded-xl p-6 text-gray-500 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-full bg-gray-100 group-hover:bg-brand-100 flex items-center justify-center transition-colors">
                                <Plus size={24} />
                            </div>
                            <span className="font-medium">Create New Loan</span>
                        </button>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Loan History</h2>
                <div className="space-y-4">
                    {clientLoans.length === 0 ? (
                        <p className="text-gray-500 italic">No loans recorded for this client.</p>
                    ) : (
                        clientLoans.map((loan) => {
                            const interest = calculateDailyInterest(loan);
                            const totalDue = loan.amount + interest;

                            return (
                                <div key={loan.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                                    <div className="flex flex-wrap items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className={clsx(
                                                    "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide",
                                                    loan.type === 'EMI' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'
                                                )}>
                                                    {loan.type}
                                                </span>
                                                <span className="text-sm text-gray-400">#{loan.id.slice(0, 8)}</span>
                                                <span className="text-sm text-gray-500">{format(new Date(loan.startDate), 'dd MMM yyyy')}</span>
                                            </div>
                                            <div className="flex items-baseline gap-4">
                                                <div className="text-gray-900">
                                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Principal</p>
                                                    <span className="text-2xl font-bold">₹ {loan.amount.toLocaleString()}</span>
                                                </div>
                                                {loan.type === 'DAILY' && loan.status === 'ACTIVE' && (
                                                    <>
                                                        <div className="text-red-600">
                                                            <p className="text-xs text-red-400 uppercase tracking-wider">Interest ({loan.rate}%)</p>
                                                            <span className="text-2xl font-bold">+ ₹ {interest.toLocaleString()}</span>
                                                        </div>
                                                        <div className="text-gray-900">
                                                            <p className="text-xs text-gray-500 uppercase tracking-wider">Total Due</p>
                                                            <span className="text-2xl font-bold text-brand-600">₹ {totalDue.toLocaleString()}</span>
                                                        </div>
                                                    </>
                                                )}
                                                {loan.type === 'EMI' && (
                                                    <div className="text-gray-900">
                                                        <p className="text-xs text-gray-500 uppercase tracking-wider">Monthly EMI</p>
                                                        <span className="text-2xl font-bold text-purple-600">₹ {(loan.emiMonthlyAmount || 0).toLocaleString()}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-500 mt-3">
                                                {loan.type === 'DAILY'
                                                    ? `Days Passed: ${differenceInDays(new Date(), new Date(loan.startDate))} days`
                                                    : `Tenure: ${loan.emiCount} Months`
                                                }
                                                {loan.mortgage && <span className="ml-4 text-gray-400">Mortgage: {loan.mortgage}</span>}
                                            </p>
                                        </div>

                                        {loan.status === 'ACTIVE' && (
                                            <div className="flex flex-col gap-2">
                                                <button className="px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg text-sm font-medium transition-colors shadow-sm">
                                                    Add Payment
                                                </button>
                                                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition-colors">
                                                    Close Loan
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            <LoanModal
                isOpen={isLoanModalOpen}
                onClose={() => setIsLoanModalOpen(false)}
                client={client}
            />
        </div>
    );
};

export default ClientDetails;
