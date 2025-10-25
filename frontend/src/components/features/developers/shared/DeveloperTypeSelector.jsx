// client/src/components/features/developers/shared/DeveloperTypeSelector.jsx
import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '../../../ui/tabs';

const developerTypes = [
    { value: 'corporate', label: 'Corporate Developers' },
    { value: 'coworking', label: 'Coworking Developers' },
    { value: 'warehouse', label: 'Warehouse Developers' },
    { value: 'mall', label: 'Mall Developers' },
];

const DeveloperTypeSelector = ({ activeType, onTypeChange }) => {
    return (
        <Tabs value={activeType} onValueChange={onTypeChange}>
            <TabsList className="grid grid-cols-4 w-full mb-6">
                {developerTypes.map(tab => (
                    <TabsTrigger key={tab.value} value={tab.value}>
                        {tab.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
};

export default DeveloperTypeSelector;