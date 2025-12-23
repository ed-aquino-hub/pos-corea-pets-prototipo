import React, { useState } from 'react';
import {
    ShoppingCart,
    Package,
    Scissors,
    Sun,
    Sparkles,
    Crown,
    Clock,
    CloudSun,
    Hand,
    Ear,
    CircleDot,
    Droplets,
    Brush,
    Cookie,
    Link,
    Bone,
    Pill,
    Bed,
    Plus,
    Minus,
    Trash2,
    CreditCard,
    Banknote,
    X,
    Check,
} from 'lucide-react';
import { Button, Card, Modal } from '../components/ui';
import { useApp } from '../context/AppContext';
import { todosLosServicios, productos } from '../data/data';

// Icon mapping
const iconMap = {
    Sun,
    CloudSun,
    Clock,
    Scissors,
    Sparkles,
    Crown,
    Hand,
    Ear,
    CircleDot,
    Droplets,
    Brush,
    Cookie,
    Link,
    Bone,
    Pill,
    Bed,
    Package,
};

const POS = () => {
    const { carrito, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, iva, total } = useApp();
    const [activeTab, setActiveTab] = useState('servicios');
    const [selectedService, setSelectedService] = useState(null);
    const [showVariantModal, setShowVariantModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    // Handle service selection
    const handleServiceClick = (service) => {
        if (service.tipoVariante) {
            setSelectedService(service);
            setShowVariantModal(true);
        } else {
            // Service without variants - add directly
            addToCart({
                id: service.id,
                nombre: service.nombre,
                precio: service.precio,
                tipo: 'servicio',
            });
        }
    };

    // Handle variant selection
    const handleVariantSelect = (variante) => {
        addToCart({
            id: variante.id,
            nombre: `${selectedService.nombre} - ${variante.nombre}`,
            precio: variante.precio,
            tipo: 'servicio',
            servicioBase: selectedService.nombre,
        });
        setShowVariantModal(false);
        setSelectedService(null);
    };

    // Handle product selection
    const handleProductClick = (producto) => {
        addToCart({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            tipo: 'producto',
        });
    };

    // Handle payment
    const handlePayment = () => {
        setPaymentSuccess(true);
        setTimeout(() => {
            clearCart();
            setPaymentSuccess(false);
            setShowPaymentModal(false);
        }, 2000);
    };

    const getVariantTitle = (tipoVariante) => {
        switch (tipoVariante) {
            case 'peso':
                return '¿Cuál es el peso de la mascota?';
            case 'tamano':
                return '¿Qué tamaño es la mascota?';
            default:
                return 'Selecciona una opción';
        }
    };

    return (
        <div className="h-full flex">
            {/* Catálogo - 60% */}
            <div className="w-[60%] flex flex-col border-r border-slate-200">
                {/* Tabs */}
                <div className="p-4 border-b border-slate-200 bg-white">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setActiveTab('servicios')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold transition-all ${activeTab === 'servicios'
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            <Scissors className="w-5 h-5" />
                            Servicios
                        </button>
                        <button
                            onClick={() => setActiveTab('productos')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold transition-all ${activeTab === 'productos'
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            <Package className="w-5 h-5" />
                            Productos
                        </button>
                    </div>
                </div>

                {/* Grid de items */}
                <div className="flex-1 overflow-auto p-4 bg-slate-50">
                    {activeTab === 'servicios' ? (
                        <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
                            {todosLosServicios.map((servicio) => {
                                const IconComponent = iconMap[servicio.icono] || Package;
                                const precioDisplay = servicio.tipoVariante
                                    ? `Desde €${Math.min(...servicio.variantes.map((v) => v.precio))}`
                                    : `€${servicio.precio}`;

                                const categoryColors = {
                                    guarderia: 'from-amber-400 to-orange-500',
                                    peluqueria: 'from-pink-400 to-rose-500',
                                };

                                return (
                                    <Card
                                        key={servicio.id}
                                        hoverable
                                        onClick={() => handleServiceClick(servicio)}
                                        className="cursor-pointer group"
                                    >
                                        <div
                                            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${categoryColors[servicio.categoria] || 'from-blue-400 to-blue-600'
                                                } flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg`}
                                        >
                                            <IconComponent className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="font-semibold text-slate-800 mb-1">
                                            {servicio.nombre}
                                        </h3>
                                        <p className="text-sm text-slate-500 mb-3 line-clamp-2">
                                            {servicio.descripcion}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-lg font-bold text-blue-600">
                                                {precioDisplay}
                                            </span>
                                            {servicio.tipoVariante && (
                                                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">
                                                    Variantes
                                                </span>
                                            )}
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
                            {productos.map((producto) => {
                                const IconComponent = iconMap[producto.icono] || Package;

                                return (
                                    <Card
                                        key={producto.id}
                                        hoverable
                                        onClick={() => handleProductClick(producto)}
                                        className="cursor-pointer group"
                                    >
                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                                            <IconComponent className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="font-semibold text-slate-800 mb-1">
                                            {producto.nombre}
                                        </h3>
                                        <p className="text-sm text-slate-500 mb-3">
                                            {producto.descripcion}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-lg font-bold text-emerald-600">
                                                €{producto.precio}
                                            </span>
                                            <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-lg">
                                                Stock: {producto.stock}
                                            </span>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Ticket - 40% */}
            <div className="w-[40%] flex flex-col bg-white">
                {/* Header */}
                <div className="p-5 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                                <ShoppingCart className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <h2 className="font-bold text-slate-800">Ticket Actual</h2>
                                <p className="text-sm text-slate-500">
                                    {carrito.length} {carrito.length === 1 ? 'item' : 'items'}
                                </p>
                            </div>
                        </div>
                        {carrito.length > 0 && (
                            <button
                                onClick={clearCart}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-auto p-4">
                    {carrito.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400">
                            <ShoppingCart className="w-16 h-16 mb-4 opacity-30" />
                            <p className="text-lg font-medium">Ticket vacío</p>
                            <p className="text-sm">Selecciona servicios o productos</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {carrito.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl"
                                >
                                    <div className="flex-1">
                                        <p className="font-medium text-slate-800">{item.nombre}</p>
                                        <p className="text-sm text-slate-500">
                                            €{item.precio.toFixed(2)} c/u
                                        </p>
                                    </div>

                                    {/* Quantity controls */}
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                                            className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors active:scale-95"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-8 text-center font-semibold text-slate-800">
                                            {item.cantidad}
                                        </span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                                            className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors active:scale-95"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {/* Item total */}
                                    <div className="w-20 text-right">
                                        <p className="font-bold text-slate-800">
                                            €{(item.precio * item.cantidad).toFixed(2)}
                                        </p>
                                    </div>

                                    {/* Remove */}
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer with totals */}
                <div className="border-t border-slate-200 p-5 bg-slate-50">
                    {/* Totals */}
                    <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-slate-600">
                            <span>Subtotal</span>
                            <span>€{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>IVA (21%)</span>
                            <span>€{iva.toFixed(2)}</span>
                        </div>
                        <div className="h-px bg-slate-200 my-2" />
                        <div className="flex justify-between text-xl font-bold text-slate-800">
                            <span>Total</span>
                            <span>€{total.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Pay Button */}
                    <Button
                        variant="success"
                        size="xl"
                        fullWidth
                        disabled={carrito.length === 0}
                        onClick={() => setShowPaymentModal(true)}
                        className="text-xl font-bold"
                    >
                        <CreditCard className="w-6 h-6" />
                        COBRAR €{total.toFixed(2)}
                    </Button>
                </div>
            </div>

            {/* Modal de Variantes */}
            <Modal
                isOpen={showVariantModal}
                onClose={() => {
                    setShowVariantModal(false);
                    setSelectedService(null);
                }}
                title={selectedService?.nombre}
                size="lg"
            >
                {selectedService && (
                    <div>
                        <p className="text-slate-600 mb-6">
                            {getVariantTitle(selectedService.tipoVariante)}
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            {selectedService.variantes.map((variante) => (
                                <button
                                    key={variante.id}
                                    onClick={() => handleVariantSelect(variante)}
                                    className="p-4 bg-slate-50 hover:bg-blue-50 border-2 border-slate-200 hover:border-blue-500 rounded-xl transition-all active:scale-95 text-left group"
                                >
                                    <p className="font-semibold text-slate-800 group-hover:text-blue-600">
                                        {variante.nombre}
                                    </p>
                                    <p className="text-2xl font-bold text-blue-600 mt-1">
                                        €{variante.precio}
                                    </p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </Modal>

            {/* Modal de Pago */}
            <Modal
                isOpen={showPaymentModal}
                onClose={() => !paymentSuccess && setShowPaymentModal(false)}
                title={paymentSuccess ? '¡Pago Exitoso!' : 'Método de Pago'}
                size="md"
            >
                {paymentSuccess ? (
                    <div className="text-center py-8">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Check className="w-10 h-10 text-emerald-600" />
                        </div>
                        <p className="text-xl font-semibold text-slate-800">
                            Cobro realizado correctamente
                        </p>
                        <p className="text-slate-500 mt-2">
                            Total: €{total.toFixed(2)}
                        </p>
                    </div>
                ) : (
                    <div>
                        <div className="text-center mb-6 pb-6 border-b border-slate-100">
                            <p className="text-slate-600">Total a cobrar</p>
                            <p className="text-4xl font-bold text-slate-800 mt-2">
                                €{total.toFixed(2)}
                            </p>
                        </div>

                        <div className="space-y-3">
                            <button
                                onClick={handlePayment}
                                className="w-full flex items-center gap-4 p-4 bg-slate-50 hover:bg-blue-50 border-2 border-slate-200 hover:border-blue-500 rounded-xl transition-all active:scale-[0.98]"
                            >
                                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                    <CreditCard className="w-6 h-6 text-blue-600" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-slate-800">Tarjeta</p>
                                    <p className="text-sm text-slate-500">Crédito o débito</p>
                                </div>
                            </button>

                            <button
                                onClick={handlePayment}
                                className="w-full flex items-center gap-4 p-4 bg-slate-50 hover:bg-emerald-50 border-2 border-slate-200 hover:border-emerald-500 rounded-xl transition-all active:scale-[0.98]"
                            >
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <Banknote className="w-6 h-6 text-emerald-600" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-slate-800">Efectivo</p>
                                    <p className="text-sm text-slate-500">Pago en metálico</p>
                                </div>
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default POS;
