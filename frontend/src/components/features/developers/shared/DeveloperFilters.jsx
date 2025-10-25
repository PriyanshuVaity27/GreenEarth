// client/src/components/features/developers/shared/DeveloperFilters.jsx
import React, { useState } from 'react';
import { Input } from '../../../ui/button';
import { Select } from '../../../ui/select';

const DeveloperFilters = ({ onFilterChange }) => {
    const [filters, setFilters] = useState({
        grade: '',
        city: '',
        status: '',
    });

    const gradeOptions = [
        { value: 'Grade A', label: 'Grade A' },
        { value: 'Grade B', label: 'Grade B' },
        { value: 'Grade C', label: 'Grade C' },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    return (
        <div className="flex space-x-4 p-4 bg-white rounded-lg shadow-sm border mb-4">
            <Input 
                type="text" 
                name="name" 
                placeholder="Search by Name or Email" 
                onChange={handleChange} 
                className="w-80"
            />
            
            <Select 
                name="grade" 
                placeholder="Filter by Grade" 
                options={gradeOptions} 
                onChange={handleChange} 
                className="w-48"
            />
            
            <Input 
                type="text" 
                name="city" 
                placeholder="Filter by City" 
                onChange={handleChange} 
                className="w-48"
            />
        </div>
    );
};

export default DeveloperFilters;