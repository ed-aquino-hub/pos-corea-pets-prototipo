import React, { useState } from 'react';
import {
    Calendar,
    Clock,
    Plus,
    ChevronLeft,
    ChevronRight,
    PawPrint,
    User,
    CheckCircle2,
    AlertCircle,
    Scissors,
    Sun,
} from 'lucide-react';
import { Card, Button } from '../components/ui';
import { citasProximas } from '../data/data';

const Agenda = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    // Get days of current month
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();

        const days = [];

        // Previous month days
        for (let i = 0; i < startingDay; i++) {
            const prevDate = new Date(year, month, -startingDay + i + 1);
            days.push({ date: prevDate, isCurrentMonth: false });
        }

        // Current month days
        for (let i = 1; i <= daysInMonth; i++) {
            days.push({ date: new Date(year, month, i), isCurrentMonth: true });
        }

        return days;
    };

    const days = getDaysInMonth(currentDate);
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

    const navigateMonth = (direction) => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
    };

    const isToday = (date) => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    const isSelected = (date) => {
        return date.toDateString() === selectedDate.toDateString();
    };

    const getEstadoStyles = (estado) => {
        switch (estado) {
            case 'confirmada':
                return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'pendiente':
                return 'bg-amber-100 text-amber-700 border-amber-200';
            default:
                return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    return (
        <div className="h-full flex flex-col lg:flex-row gap-6 p-6">
            {/* Calendar */}
            <Card className="lg:w-96 shrink-0">
                {/* Month Navigation */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => navigateMonth(-1)}
                        className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <h2 className="text-lg font-bold text-slate-800">
                        {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </h2>
                    <button
                        onClick={() => navigateMonth(1)}
                        className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                        <ChevronRight className="w-5 h-5 text-slate-600" />
                    </button>
                </div>

                {/* Day Names */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                    {dayNames.map((day) => (
                        <div
                            key={day}
                            className="text-center text-xs font-medium text-slate-500 py-2"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 gap-1">
                    {days.map(({ date, isCurrentMonth }, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedDate(date)}
                            className={`
                aspect-square flex items-center justify-center rounded-xl text-sm font-medium
                transition-all active:scale-95
                ${!isCurrentMonth ? 'text-slate-300' : ''}
                ${isCurrentMonth && !isToday(date) && !isSelected(date) ? 'text-slate-700 hover:bg-slate-100' : ''}
                ${isToday(date) && !isSelected(date) ? 'bg-blue-100 text-blue-600' : ''}
                ${isSelected(date) ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : ''}
              `}
                        >
                            {date.getDate()}
                        </button>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="mt-6 pt-6 border-t border-slate-100">
                    <Button variant="primary" fullWidth>
                        <Plus className="w-5 h-5" />
                        Nueva Cita
                    </Button>
                </div>
            </Card>

            {/* Day View */}
            <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            {selectedDate.toLocaleDateString('es-ES', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                            })}
                        </h2>
                        <p className="text-slate-500">
                            {citasProximas.length} citas programadas
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-blue-600" />
                        </div>
                    </div>
                </div>

                {/* Citas List */}
                <div className="flex-1 overflow-auto space-y-3">
                    {citasProximas.map((cita) => (
                        <Card
                            key={cita.id}
                            hoverable
                            className="cursor-pointer border-l-4"
                            style={{
                                borderLeftColor: cita.estado === 'confirmada' ? '#10b981' : '#f59e0b',
                            }}
                        >
                            <div className="flex items-start gap-4">
                                {/* Time */}
                                <div className="text-center min-w-[60px]">
                                    <div className="w-14 h-14 bg-slate-100 rounded-xl flex flex-col items-center justify-center">
                                        <Clock className="w-4 h-4 text-slate-400 mb-0.5" />
                                        <span className="text-sm font-bold text-slate-800">
                                            {cita.hora}
                                        </span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <PawPrint className="w-4 h-4 text-blue-500" />
                                        <span className="font-semibold text-slate-800">
                                            {cita.mascota}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                                        <User className="w-3.5 h-3.5" />
                                        <span>{cita.cliente}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {cita.servicio.includes('Peluquería') ? (
                                            <Scissors className="w-4 h-4 text-pink-500" />
                                        ) : (
                                            <Sun className="w-4 h-4 text-amber-500" />
                                        )}
                                        <span className="text-sm text-slate-600">{cita.servicio}</span>
                                    </div>
                                </div>

                                {/* Status */}
                                <div
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${getEstadoStyles(
                                        cita.estado
                                    )}`}
                                >
                                    {cita.estado === 'confirmada' ? (
                                        <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />
                                    ) : (
                                        <AlertCircle className="w-3.5 h-3.5 inline mr-1" />
                                    )}
                                    {cita.estado.charAt(0).toUpperCase() + cita.estado.slice(1)}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Agenda;
