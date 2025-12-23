import React, { useState } from 'react';
import {
    Users,
    Search,
    Plus,
    Phone,
    Mail,
    PawPrint,
    ChevronRight,
    Dog,
    Cat,
} from 'lucide-react';
import { Card, Button, Input } from '../components/ui';
import { clientes } from '../data/data';

const Clientes = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCliente, setSelectedCliente] = useState(null);

    const filteredClientes = clientes.filter(
        (cliente) =>
            cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cliente.telefono.includes(searchTerm) ||
            cliente.mascotas.some((m) =>
                m.nombre.toLowerCase().includes(searchTerm.toLowerCase())
            )
    );

    return (
        <div className="h-full flex flex-col lg:flex-row gap-6 p-6">
            {/* Lista de Clientes */}
            <div className="lg:w-96 flex flex-col shrink-0">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">Clientes</h1>
                        <p className="text-sm text-slate-500">
                            {clientes.length} clientes registrados
                        </p>
                    </div>
                    <Button variant="primary" size="sm">
                        <Plus className="w-4 h-4" />
                        Nuevo
                    </Button>
                </div>

                {/* Search */}
                <div className="mb-4">
                    <Input
                        icon={Search}
                        placeholder="Buscar cliente o mascota..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* List */}
                <div className="flex-1 overflow-auto space-y-2">
                    {filteredClientes.map((cliente) => (
                        <button
                            key={cliente.id}
                            onClick={() => setSelectedCliente(cliente)}
                            className={`w-full p-4 rounded-xl text-left transition-all active:scale-[0.98] ${selectedCliente?.id === cliente.id
                                    ? 'bg-blue-50 border-2 border-blue-500'
                                    : 'bg-white border-2 border-slate-100 hover:border-slate-200'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg ${selectedCliente?.id === cliente.id
                                            ? 'bg-blue-600'
                                            : 'bg-gradient-to-br from-slate-400 to-slate-500'
                                        }`}
                                >
                                    {cliente.nombre.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-slate-800">
                                        {cliente.nombre}
                                    </p>
                                    <div className="flex items-center gap-2 text-sm text-slate-500">
                                        <PawPrint className="w-3.5 h-3.5" />
                                        <span>
                                            {cliente.mascotas.length}{' '}
                                            {cliente.mascotas.length === 1 ? 'mascota' : 'mascotas'}
                                        </span>
                                    </div>
                                </div>
                                <ChevronRight
                                    className={`w-5 h-5 ${selectedCliente?.id === cliente.id
                                            ? 'text-blue-500'
                                            : 'text-slate-300'
                                        }`}
                                />
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Detalle de Cliente */}
            <div className="flex-1 min-h-0">
                {selectedCliente ? (
                    <div className="h-full flex flex-col">
                        {/* Cliente Header */}
                        <Card className="mb-4">
                            <div className="flex items-start gap-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                                    {selectedCliente.nombre.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-xl font-bold text-slate-800">
                                        {selectedCliente.nombre}
                                    </h2>
                                    <div className="flex flex-wrap gap-4 mt-2">
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Phone className="w-4 h-4 text-slate-400" />
                                            <span>{selectedCliente.telefono}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Mail className="w-4 h-4 text-slate-400" />
                                            <span>{selectedCliente.email}</span>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">
                                    Editar
                                </Button>
                            </div>
                        </Card>

                        {/* Mascotas */}
                        <div className="flex-1 overflow-auto">
                            <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                                <PawPrint className="w-5 h-5 text-blue-500" />
                                Mascotas
                            </h3>
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                                {selectedCliente.mascotas.map((mascota) => (
                                    <Card key={mascota.id} hoverable className="cursor-pointer">
                                        <div className="flex items-start gap-4">
                                            <div
                                                className={`w-14 h-14 rounded-xl flex items-center justify-center ${mascota.especie === 'Perro'
                                                        ? 'bg-amber-100'
                                                        : 'bg-purple-100'
                                                    }`}
                                            >
                                                {mascota.especie === 'Perro' ? (
                                                    <Dog
                                                        className={`w-7 h-7 ${mascota.especie === 'Perro'
                                                                ? 'text-amber-600'
                                                                : 'text-purple-600'
                                                            }`}
                                                    />
                                                ) : (
                                                    <Cat className="w-7 h-7 text-purple-600" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-slate-800">
                                                    {mascota.nombre}
                                                </h4>
                                                <p className="text-sm text-slate-500">{mascota.raza}</p>
                                                <div className="flex gap-3 mt-2">
                                                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">
                                                        {mascota.peso}kg
                                                    </span>
                                                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">
                                                        {mascota.edad} años
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}

                                {/* Add Pet Card */}
                                <button className="p-6 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:text-blue-500 hover:border-blue-300 hover:bg-blue-50/50 transition-all flex flex-col items-center justify-center gap-2">
                                    <Plus className="w-8 h-8" />
                                    <span className="font-medium">Añadir mascota</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <Users className="w-20 h-20 mb-4 opacity-30" />
                        <p className="text-lg font-medium">Selecciona un cliente</p>
                        <p className="text-sm">para ver sus detalles y mascotas</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Clientes;
