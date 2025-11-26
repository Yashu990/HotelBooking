import React from 'react';
import { Button } from '../ui';

const BookingStickyBar = ({ price, isVisible, onScheduleVisit, onApplyNow }) => {
    return (
        <div
            className={`
        fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg transform transition-transform duration-300 z-40 md:hidden
        ${isVisible ? 'translate-y-0' : 'translate-y-full'}
      `}
        >
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-gray-500">Starting from</p>
                    <p className="text-xl font-bold text-brandCoral">₹{price.toLocaleString()}<span className="text-sm font-normal text-gray-500">/mo</span></p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={onScheduleVisit}>
                        Visit
                    </Button>
                    <Button variant="primary" size="sm" onClick={onApplyNow}>
                        Apply
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default BookingStickyBar;
