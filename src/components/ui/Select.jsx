import React from 'react';
import { FiChevronDown } from 'react-icons/fi';

const Select = ({
    label,
    options = [],
    value,
    onChange,
    error,
    helperText,
    className = '',
    placeholder = 'Select an option',
    disabled,
    ...props
}) => {
    const selectId = props.id || props.name || Math.random().toString(36).substr(2, 9);

    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label htmlFor={selectId} className="block text-sm font-medium text-charcoal mb-1.5">
                    {label}
                </label>
            )}
            <div className="relative">
                <select
                    id={selectId}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    className={`
            w-full bg-white border rounded-lg py-2.5 pl-4 pr-10 text-charcoal appearance-none
            focus:outline-none focus:ring-2 focus:ring-brandCoral/20 focus:border-brandCoral transition-colors
            disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-gray-200'}
            ${!value ? 'text-gray-400' : ''}
          `}
                    {...props}
                >
                    <option value="" disabled>{placeholder}</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                    <FiChevronDown />
                </div>
            </div>
            {(error || helperText) && (
                <p className={`mt-1.5 text-sm ${error ? 'text-red-500' : 'text-gray-500'}`}>
                    {error || helperText}
                </p>
            )}
        </div>
    );
};

export default Select;
