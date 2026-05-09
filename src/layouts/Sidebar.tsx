import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, PieChart, Banknote } from 'lucide-react';
import { clsx } from 'clsx';

const Sidebar = () => {
    const navItems = [
        { to: '/', icon: LayoutDashboard, label: 'Dashboard', exact: true },
        { to: '/clients', icon: Users, label: 'Clients' },
        { to: '/give-loan', icon: Banknote, label: 'Give Loan' },
        { to: '/loans', icon: FileText, label: 'All Loans' },
        { to: '/reports', icon: PieChart, label: 'Reports' },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
            <div className="p-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <img src="/brand-logo.svg" alt="JD Finance" className="w-12 h-12 object-contain scale-125" />
                    <div>
                        <h1 className="text-2xl font-bold leading-none text-white tracking-tight">JD Finance</h1>
                        <p className="text-xs text-brand-300 font-medium tracking-wide mt-0.5">Finance Made Simple</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.exact}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                                isActive
                                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/50'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            )
                        }
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800">
                    <p className="text-xs text-slate-400 font-medium">Logged in as</p>
                    <p className="text-sm font-bold text-white mt-1">Admin User</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
