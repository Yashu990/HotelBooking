import React from 'react';

const Card = ({ children, className = '', hover = false, onClick, ...props }) => {
    return (
        <div
            className={`
        bg-white rounded-2xl border border-gray-200 overflow-hidden
        ${hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all duration-300' : 'shadow-sm'}
        ${className}
      `}
            onClick={onClick}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
