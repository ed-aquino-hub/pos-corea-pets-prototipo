import React, { createContext, useContext, useState, useReducer } from 'react';
import { locales, usuarioActual, todosLosServicios, productos } from '../data/data';

// Initial state
const initialState = {
    localActual: locales[0],
    usuario: usuarioActual,
    carrito: [],
    servicios: todosLosServicios,
    productos: productos,
};

// Action types
const ACTIONS = {
    SET_LOCAL: 'SET_LOCAL',
    ADD_TO_CART: 'ADD_TO_CART',
    REMOVE_FROM_CART: 'REMOVE_FROM_CART',
    UPDATE_QUANTITY: 'UPDATE_QUANTITY',
    CLEAR_CART: 'CLEAR_CART',
};

// Reducer
function appReducer(state, action) {
    switch (action.type) {
        case ACTIONS.SET_LOCAL:
            return {
                ...state,
                localActual: action.payload,
            };

        case ACTIONS.ADD_TO_CART: {
            const existingIndex = state.carrito.findIndex(
                (item) => item.id === action.payload.id
            );

            if (existingIndex >= 0) {
                const updatedCarrito = [...state.carrito];
                updatedCarrito[existingIndex] = {
                    ...updatedCarrito[existingIndex],
                    cantidad: updatedCarrito[existingIndex].cantidad + 1,
                };
                return { ...state, carrito: updatedCarrito };
            }

            return {
                ...state,
                carrito: [...state.carrito, { ...action.payload, cantidad: 1 }],
            };
        }

        case ACTIONS.REMOVE_FROM_CART:
            return {
                ...state,
                carrito: state.carrito.filter((item) => item.id !== action.payload),
            };

        case ACTIONS.UPDATE_QUANTITY: {
            const { id, cantidad } = action.payload;
            if (cantidad <= 0) {
                return {
                    ...state,
                    carrito: state.carrito.filter((item) => item.id !== id),
                };
            }
            return {
                ...state,
                carrito: state.carrito.map((item) =>
                    item.id === id ? { ...item, cantidad } : item
                ),
            };
        }

        case ACTIONS.CLEAR_CART:
            return {
                ...state,
                carrito: [],
            };

        default:
            return state;
    }
}

// Create context
const AppContext = createContext(null);

// Provider component
export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(appReducer, initialState);

    // Actions
    const setLocal = (local) => {
        dispatch({ type: ACTIONS.SET_LOCAL, payload: local });
    };

    const addToCart = (item) => {
        dispatch({ type: ACTIONS.ADD_TO_CART, payload: item });
    };

    const removeFromCart = (itemId) => {
        dispatch({ type: ACTIONS.REMOVE_FROM_CART, payload: itemId });
    };

    const updateQuantity = (itemId, cantidad) => {
        dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { id: itemId, cantidad } });
    };

    const clearCart = () => {
        dispatch({ type: ACTIONS.CLEAR_CART });
    };

    // Calculate totals
    const subtotal = state.carrito.reduce(
        (sum, item) => sum + item.precio * item.cantidad,
        0
    );
    const iva = subtotal * 0.21; // 21% IVA
    const total = subtotal + iva;

    const value = {
        ...state,
        locales,
        setLocal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        iva,
        total,
        carritoCount: state.carrito.reduce((sum, item) => sum + item.cantidad, 0),
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Custom hook
export function useApp() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}

export default AppContext;
