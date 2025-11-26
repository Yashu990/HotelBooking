import React from 'react';
import { FiLoader } from 'react-icons/fi';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    className = '',
    disabled,
    type = 'button',
    onClick,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-brandCoral text-white hover:bg-opacity-90 focus:ring-brandCoral shadow-sm hover:shadow-md',
        secondary: 'bg-charcoal text-white hover:bg-gray-800 focus:ring-charcoal shadow-sm',
        outline: 'border-2 border-brandCoral text-brandCoral hover:bg-brandCoral hover:text-white focus:ring-brandCoral',
        ghost: 'text-charcoal hover:bg-gray-100 focus:ring-gray-200',
        link: 'text-brandCoral hover:underline p-0 h-auto',
        icon: 'p-2 rounded-full hover:bg-gray-100 text-charcoal',
    };

    const sizes = {
        sm: 'text-sm px-3 py-1.5 rounded-md gap-1.5',
        md: 'text-base px-5 py-2.5 rounded-full gap-2',
        lg: 'text-lg px-8 py-3.5 rounded-full gap-2.5',
        icon: 'p-2',
    };

    // Override size styles for link and icon variants if needed, or handle separately
    const sizeStyles = variant === 'link' ? '' : (variant === 'icon' ? sizes.icon : sizes[size]);

    return (
        <button
            type={type}
            className={`${baseStyles} ${variants[variant]} ${sizeStyles} ${className}`}
            disabled={disabled || isLoading}
            onClick={onClick}
            {...props}
        >
            {isLoading && <FiLoader className="animate-spin" />}
            {!isLoading && leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {!isLoading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        </button>
    );
};

export default Button;
