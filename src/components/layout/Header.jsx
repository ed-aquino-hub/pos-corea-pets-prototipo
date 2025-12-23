import React, { useState } from 'react';
import { MapPin, ChevronDown, User, Bell } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Header = () => {
    const { localActual, locales, setLocal, usuario } = useApp();
    const [showLocalDropdown, setShowLocalDropdown] = useState(false);

    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
            {/* Local Selector */}
            <div className="relative">
                <button
                    onClick={() => setShowLocalDropdown(!showLocalDropdown)}
                    className="flex items-center gap-3 px-4 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
                >
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-semibold text-slate-800">
                            {localActual.nombre}
                        </p>
                        <p className="text-xs text-slate-500">{localActual.direccion}</p>
                    </div>
                    <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform ${showLocalDropdown ? 'rotate-180' : ''
                            }`}
                    />
                </button>

                {/* Dropdown */}
                {showLocalDropdown && (
                    <>
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setShowLocalDropdown(false)}
                        />
                        <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-100 z-20 overflow-hidden">
                            {locales.map((local) => (
                                <button
                                    key={local.id}
                                    onClick={() => {
                                        setLocal(local);
                                        setShowLocalDropdown(false);
                                    }}
                                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors ${localActual.id === local.id ? 'bg-blue-50' : ''
                                        }`}
                                >
                                    <div
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${localActual.id === local.id
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-slate-100 text-slate-500'
                                            }`}
                                    >
                                        <MapPin className="w-4 h-4" />
                                    </div>
                                    <div className="text-left">
                                        <p
                                            className={`text-sm font-medium ${localActual.id === local.id
                                                    ? 'text-blue-600'
                                                    : 'text-slate-800'
                                                }`}
                                        >
                                            {local.nombre}
                                        </p>
                                        <p className="text-xs text-slate-500">{local.direccion}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
                {/* Notifications */}
                <button className="relative w-10 h-10 bg-slate-50 hover:bg-slate-100 rounded-xl flex items-center justify-center transition-colors">
                    <Bell className="w-5 h-5 text-slate-600" />
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
                </button>

                {/* User */}
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800">{usuario.nombre}</p>
                        <p className="text-xs text-slate-500">{usuario.rol}</p>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold">
                        {usuario.nombre.charAt(0)}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
