import React from 'react';

const Card = ({
    children,
    className = '',
    onClick,
    hoverable = false,
    padding = 'md',
    ...props
}) => {
    const baseClasses = `
    bg-white rounded-2xl shadow-sm border border-slate-100
    transition-all duration-200
  `;

    const hoverClasses = hoverable
        ? 'cursor-pointer hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-200 active:scale-[0.98]'
        : '';

    const paddingSizes = {
        none: '',
        sm: 'p-3',
        md: 'p-5',
        lg: 'p-6',
        xl: 'p-8',
    };

    return (
        <div
            onClick={onClick}
            className={`${baseClasses} ${hoverClasses} ${paddingSizes[padding]} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

// Sub-components for semantic structure
Card.Header = ({ children, className = '' }) => (
    <div className={`mb-4 ${className}`}>{children}</div>
);

Card.Title = ({ children, className = '' }) => (
    <h3 className={`text-lg font-semibold text-slate-800 ${className}`}>{children}</h3>
);

Card.Description = ({ children, className = '' }) => (
    <p className={`text-sm text-slate-500 mt-1 ${className}`}>{children}</p>
);

Card.Content = ({ children, className = '' }) => (
    <div className={className}>{children}</div>
);

Card.Footer = ({ children, className = '' }) => (
    <div className={`mt-4 pt-4 border-t border-slate-100 ${className}`}>{children}</div>
);

export default Card;
