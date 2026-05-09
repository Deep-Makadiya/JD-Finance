import {
    Users,
    Wallet,
    Calendar,
    AlertCircle,
    Banknote,
    FileText
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    // Mock Data
    const stats = [
        {
            label: 'Given Today',
            value: '₹0',
            icon: Banknote,
            color: 'blue' as const,
            trend: 'No loans given today'
        },
        {
            label: 'New Clients',
            value: '0',
            icon: Users,
            color: 'purple' as const,
            trend: 'Today\'s new joiners'
        },
        {
            label: 'Active Loans',
            value: '12',
            icon: FileText,
            color: 'yellow' as const,
            trend: 'Total running loans'
        },
        {
            label: 'Money Expected',
            value: '₹15,000',
            icon: Calendar,
            color: 'green' as const,
            trend: 'Due today'
        },
        {
            label: 'Overdue Amount',
            value: '₹5,000',
            icon: AlertCircle,
            color: 'red' as const,
            trend: 'Needs attention'
        },
        {
            label: 'Total Outstanding',
            value: '₹1,25,000',
            icon: Wallet,
            color: 'blue' as const,
            trend: 'Principal + Interest'
        }
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-2">Overview of your finance business today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <StatCard
                        key={index}
                        label={stat.label}
                        value={stat.value}
                        icon={stat.icon}
                        color={stat.color}
                        trend={stat.trend}
                        onClick={() => navigate('/reports')}
                    />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
