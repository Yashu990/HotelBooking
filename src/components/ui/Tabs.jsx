import React, { useState } from 'react';

const Tabs = ({ tabs, defaultTab = 0, onChange, className = '' }) => {
    const [activeTab, setActiveTab] = useState(defaultTab);

    const handleTabClick = (index) => {
        setActiveTab(index);
        if (onChange) onChange(index);
    };

    return (
        <div className={`w-full ${className}`}>
            {/* Tab List */}
            <div className="flex border-b border-gray-200 mb-6 overflow-x-auto scrollbar-hide">
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        onClick={() => handleTabClick(index)}
                        className={`
              px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors relative
              ${activeTab === index
                                ? 'text-brandCoral'
                                : 'text-gray-500 hover:text-charcoal'
                            }
            `}
                        role="tab"
                        aria-selected={activeTab === index}
                        aria-controls={`panel-${index}`}
                    >
                        {tab.label}
                        {activeTab === index && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brandCoral rounded-t-full" />
                        )}
                    </button>
                ))}
            </div>

            {/* Tab Panels */}
            <div className="relative">
                {tabs.map((tab, index) => (
                    <div
                        key={index}
                        id={`panel-${index}`}
                        role="tabpanel"
                        hidden={activeTab !== index}
                        className={`transition-opacity duration-300 ${activeTab === index ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
                    >
                        {tab.content}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tabs;
