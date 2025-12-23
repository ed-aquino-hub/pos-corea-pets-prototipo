import React from 'react';

const Input = ({
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    disabled = false,
    className = '',
    icon: Icon,
    ...props
}) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Icon size={20} />
                    </div>
                )}
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    className={`
            w-full py-3 px-4 ${Icon ? 'pl-12' : ''}
            bg-white border-2 border-slate-200 rounded-xl
            text-slate-800 placeholder:text-slate-400
            transition-all duration-200
            focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10
            disabled:bg-slate-100 disabled:cursor-not-allowed
            ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : ''}
          `}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-2 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

// Textarea variant
Input.Textarea = ({
    label,
    placeholder,
    value,
    onChange,
    error,
    disabled = false,
    rows = 4,
    className = '',
    ...props
}) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    {label}
                </label>
            )}
            <textarea
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
                rows={rows}
                className={`
          w-full py-3 px-4
          bg-white border-2 border-slate-200 rounded-xl
          text-slate-800 placeholder:text-slate-400
          transition-all duration-200 resize-none
          focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10
          disabled:bg-slate-100 disabled:cursor-not-allowed
          ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : ''}
        `}
                {...props}
            />
            {error && (
                <p className="mt-2 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

// Select variant
Input.Select = ({
    label,
    value,
    onChange,
    options = [],
    placeholder = 'Seleccionar...',
    error,
    disabled = false,
    className = '',
    ...props
}) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    {label}
                </label>
            )}
            <select
                value={value}
                onChange={onChange}
                disabled={disabled}
                className={`
          w-full py-3 px-4
          bg-white border-2 border-slate-200 rounded-xl
          text-slate-800 appearance-none cursor-pointer
          transition-all duration-200
          focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10
          disabled:bg-slate-100 disabled:cursor-not-allowed
          ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : ''}
        `}
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.75rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                }}
                {...props}
            >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="mt-2 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

export default Input;
