import React from 'react';

const Button = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    disabled = false,
    fullWidth = false,
    className = '',
    type = 'button',
    ...props
}) => {
    const baseClasses = `
    inline-flex items-center justify-center font-semibold
    rounded-xl transition-all duration-200 ease-out
    active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
    disabled:active:scale-100 select-none
  `;

    const variants = {
        primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25',
        secondary: 'bg-slate-200 hover:bg-slate-300 text-slate-800',
        success: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25',
        danger: 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/25',
        warning: 'bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/25',
        ghost: 'bg-transparent hover:bg-slate-100 text-slate-700',
        outline: 'bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
    };

    const sizes = {
        sm: 'py-2 px-4 text-sm gap-1.5',
        md: 'py-3 px-6 text-base gap-2',
        lg: 'py-4 px-8 text-lg gap-2.5',
        xl: 'py-5 px-10 text-xl gap-3',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
