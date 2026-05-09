import { useStore } from '../store/useStore';
import { format } from 'date-fns';

const Loans = () => {
    const { loans } = useStore();

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">All Loans</h1>
            <p className="text-gray-500 mb-4">Master list of all loans.</p>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Amount</th>
                                <th className="px-6 py-4 font-medium">Type</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loans.map(loan => (
                                <tr key={loan.id}>
                                    <td className="px-6 py-4">{format(new Date(loan.startDate), 'dd MMM yyyy')}</td>
                                    <td className="px-6 py-4">₹ {loan.amount}</td>
                                    <td className="px-6 py-4">{loan.type}</td>
                                    <td className="px-6 py-4">{loan.status}</td>
                                </tr>
                            ))}
                            {loans.length === 0 && (
                                <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No loans found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Loans;
