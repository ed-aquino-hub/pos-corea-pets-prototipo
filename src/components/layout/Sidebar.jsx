import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingCart,
    Calendar,
    Users,
    PawPrint,
} from 'lucide-react';

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/pos', icon: ShoppingCart, label: 'POS' },
    { path: '/agenda', icon: Calendar, label: 'Agenda' },
    { path: '/clientes', icon: Users, label: 'Clientes' },
];

const Sidebar = () => {
    return (
        <aside className="w-20 lg:w-64 bg-slate-900 h-screen flex flex-col shrink-0">
            {/* Logo */}
            <div className="p-4 lg:p-6 flex items-center justify-center lg:justify-start gap-3 border-b border-slate-800">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <PawPrint className="w-7 h-7 text-white" />
                </div>
                <div className="hidden lg:block">
                    <h1 className="text-white font-bold text-lg">COREA PETS</h1>
                    <p className="text-slate-400 text-xs">Sistema POS</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-3 lg:p-4">
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center justify-center lg:justify-start gap-3 px-3 py-3.5 rounded-xl transition-all duration-200 group ${isActive
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                    }`
                                }
                            >
                                <item.icon className="w-6 h-6 shrink-0" />
                                <span className="hidden lg:block font-medium">{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-slate-800">
                <div className="hidden lg:block text-center">
                    <p className="text-slate-500 text-xs">v1.0.0</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
