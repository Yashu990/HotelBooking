import React, { useState } from 'react';

const Avatar = ({ src, alt, size = 'md', fallback, className = '' }) => {
    const [error, setError] = useState(false);

    const sizes = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-16 h-16 text-base',
        xl: 'w-24 h-24 text-xl',
    };

    const getInitials = (name) => {
        if (!name) return '?';
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div
            className={`
        relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-100
        ${sizes[size]}
        ${className}
      `}
        >
            {src && !error ? (
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-cover"
                    onError={() => setError(true)}
                />
            ) : (
                <span className="font-medium text-gray-600">
                    {fallback || getInitials(alt)}
                </span>
            )}
        </div>
    );
};

export default Avatar;
