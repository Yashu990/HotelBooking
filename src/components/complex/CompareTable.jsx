import React from 'react';
import { FiCheck, FiX } from 'react-icons/fi';
import { Button } from '../ui';

const CompareTable = ({ items = [], features = [], onSelect }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]">
                <thead>
                    <tr>
                        <th className="p-4 text-left border-b-2 border-gray-100 w-1/4">Feature</th>
                        {items.map((item, index) => (
                            <th key={index} className="p-4 text-center border-b-2 border-gray-100 w-1/4">
                                <div className="font-heading font-bold text-lg text-charcoal">{item.name}</div>
                                <div className="text-brandCoral font-bold mt-1">{item.price}</div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {features.map((feature, featureIndex) => (
                        <tr key={featureIndex} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                            <td className="p-4 font-medium text-gray-600">{feature.label}</td>
                            {items.map((item, itemIndex) => {
                                const value = item[feature.key];
                                return (
                                    <td key={itemIndex} className="p-4 text-center text-charcoal">
                                        {typeof value === 'boolean' ? (
                                            value ? <FiCheck className="mx-auto text-green-500" /> : <FiX className="mx-auto text-gray-300" />
                                        ) : (
                                            value
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                    <tr>
                        <td className="p-4"></td>
                        {items.map((item, index) => (
                            <td key={index} className="p-4 text-center">
                                <Button
                                    variant="primary"
                                    size="sm"
                                    className="w-full"
                                    onClick={() => onSelect && onSelect(item)}
                                >
                                    Select
                                </Button>
                            </td>
                        ))}
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default CompareTable;
