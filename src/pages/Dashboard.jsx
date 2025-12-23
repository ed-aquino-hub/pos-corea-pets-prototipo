import React from 'react';
import {
    DollarSign,
    Calendar,
    PawPrint,
    Users,
    TrendingUp,
    Clock,
    CheckCircle2,
    AlertCircle,
} from 'lucide-react';
import { Card } from '../components/ui';
import { estadisticas, citasProximas } from '../data/data';

const StatCard = ({ icon: Icon, label, value, subvalue, color, trend }) => {
    const colors = {
        blue: 'bg-blue-100 text-blue-600',
        green: 'bg-emerald-100 text-emerald-600',
        purple: 'bg-purple-100 text-purple-600',
        orange: 'bg-orange-100 text-orange-600',
    };

    return (
        <Card className="relative overflow-hidden">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
                    <p className="text-3xl font-bold text-slate-800">{value}</p>
                    {subvalue && (
                        <p className="text-sm text-slate-500 mt-1">{subvalue}</p>
                    )}
                    {trend && (
                        <div className="flex items-center gap-1 mt-2">
                            <TrendingUp className="w-4 h-4 text-emerald-500" />
                            <span className="text-sm font-medium text-emerald-600">
                                {trend}
                            </span>
                        </div>
                    )}
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
        </Card>
    );
};

const Dashboard = () => {
    const getEstadoStyles = (estado) => {
        switch (estado) {
            case 'confirmada':
                return 'bg-emerald-100 text-emerald-700';
            case 'pendiente':
                return 'bg-amber-100 text-amber-700';
            case 'cancelada':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
                <p className="text-slate-500 mt-1">
                    Resumen de actividad • {new Date().toLocaleDateString('es-ES', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                    })}
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    icon={DollarSign}
                    label="Ingresos Hoy"
                    value={`€${estadisticas.ingresosHoy}`}
                    subvalue={`€${estadisticas.ingresosSemana} esta semana`}
                    color="green"
                    trend="+12% vs ayer"
                />
                <StatCard
                    icon={Calendar}
                    label="Citas Hoy"
                    value={estadisticas.citasHoy}
                    subvalue={`${estadisticas.citasSemana} esta semana`}
                    color="blue"
                />
                <StatCard
                    icon={PawPrint}
                    label="Mascotas Atendidas"
                    value={estadisticas.mascotasAtendidas}
                    subvalue="Este mes"
                    color="purple"
                />
                <StatCard
                    icon={Users}
                    label="Clientes Activos"
                    value={estadisticas.clientesActivos}
                    subvalue="Total registrados"
                    color="orange"
                />
            </div>

            {/* Citas del día */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Próximas Citas */}
                <Card padding="none" className="overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-800">
                                    Próximas Citas
                                </h2>
                                <p className="text-sm text-slate-500">Agenda de hoy</p>
                            </div>
                            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="divide-y divide-slate-50">
                        {citasProximas.slice(0, 5).map((cita) => (
                            <div
                                key={cita.id}
                                className="p-4 hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    {/* Hora */}
                                    <div className="text-center min-w-[60px]">
                                        <div className="text-lg font-bold text-slate-800">
                                            {cita.hora}
                                        </div>
                                        <div className="text-xs text-slate-400">
                                            {cita.fecha}
                                        </div>
                                    </div>

                                    {/* Separador */}
                                    <div className="w-1 h-12 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full" />

                                    {/* Info */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold text-slate-800">
                                                {cita.mascota}
                                            </p>
                                            <span className="text-slate-400">•</span>
                                            <p className="text-sm text-slate-500">{cita.cliente}</p>
                                        </div>
                                        <p className="text-sm text-slate-600 mt-0.5">
                                            {cita.servicio}
                                        </p>
                                    </div>

                                    {/* Estado */}
                                    <span
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium ${getEstadoStyles(
                                            cita.estado
                                        )}`}
                                    >
                                        {cita.estado === 'confirmada' && (
                                            <CheckCircle2 className="w-3 h-3 inline mr-1" />
                                        )}
                                        {cita.estado === 'pendiente' && (
                                            <AlertCircle className="w-3 h-3 inline mr-1" />
                                        )}
                                        {cita.estado.charAt(0).toUpperCase() + cita.estado.slice(1)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Ingresos */}
                <Card>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-800">
                                Resumen de Ingresos
                            </h2>
                            <p className="text-sm text-slate-500">Este mes</p>
                        </div>
                        <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-emerald-600" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        {/* Barra de progreso visual */}
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-600">Meta mensual</span>
                                <span className="font-semibold text-slate-800">
                                    €{estadisticas.ingresosMes} / €10,000
                                </span>
                            </div>
                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500"
                                    style={{
                                        width: `${(estadisticas.ingresosMes / 10000) * 100}%`,
                                    }}
                                />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">
                                {Math.round((estadisticas.ingresosMes / 10000) * 100)}% completado
                            </p>
                        </div>

                        {/* Desglose */}
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                            <div className="text-center p-3 bg-slate-50 rounded-xl">
                                <p className="text-2xl font-bold text-slate-800">
                                    €{estadisticas.ingresosHoy}
                                </p>
                                <p className="text-xs text-slate-500 mt-1">Hoy</p>
                            </div>
                            <div className="text-center p-3 bg-slate-50 rounded-xl">
                                <p className="text-2xl font-bold text-slate-800">
                                    €{estadisticas.ingresosSemana}
                                </p>
                                <p className="text-xs text-slate-500 mt-1">Esta semana</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
