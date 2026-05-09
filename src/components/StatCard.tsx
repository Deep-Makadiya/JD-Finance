import type { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardProps {
    label: string;
    value: string;
    icon: LucideIcon;
    color: 'blue' | 'green' | 'red' | 'yellow' | 'purple';
    trend?: string;
    onClick?: () => void;
}

const colorStyles = {
    blue: 'bg-brand-50 text-brand-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    purple: 'bg-purple-50 text-purple-600',
};

const StatCard = ({ label, value, icon: Icon, color, trend, onClick }: StatCardProps) => {
    return (
        <div
            onClick={onClick}
            className={clsx(
                "bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer",
                onClick && "cursor-pointer"
            )}
        >
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{label}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
                    {trend && <p className="text-xs text-gray-400 mt-1">{trend}</p>}
                </div>
                <div className={clsx("p-3 rounded-lg", colorStyles[color])}>
                    <Icon size={24} />
                </div>
            </div>
        </div>
    );
};

export default StatCard;
