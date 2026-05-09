import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Search, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Reports = () => {
    const { clients, loans } = useStore();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.phone.includes(searchTerm)
    );

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
                <p className="text-gray-500 mt-2">Select a client to view and download their financial report.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                    <div className="relative max-w-md">
                        <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search clients..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-sm">
                                <th className="px-6 py-4 font-medium">Client Name</th>
                                <th className="px-6 py-4 font-medium">Active Loans</th>
                                <th className="px-6 py-4 font-medium">Total Debt (Principal)</th>
                                <th className="px-6 py-4 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredClients.map((client) => {
                                const clientLoans = loans.filter(l => l.clientId === client.id && l.status === 'ACTIVE');
                                const totalDebt = clientLoans.reduce((sum, l) => sum + l.amount, 0);

                                return (
                                    <tr key={client.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                                                    {client.name.charAt(0)}
                                                </div>
                                                {client.name}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {clientLoans.length} Loans
                                        </td>
                                        <td className="px-6 py-4 text-gray-900 font-medium">
                                            ₹ {totalDebt.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link
                                                to={`/clients/${client.id}`}
                                                className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium text-sm hover:underline"
                                            >
                                                <FileText size={16} />
                                                View Report
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filteredClients.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                        No clients found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Reports;
