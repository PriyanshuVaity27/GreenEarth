// client/src/components/features/land/LandForm.jsx
import React, { useState } from 'react';
import { useMutation, useQueryClient } = '@tanstack/react-query';
import { createLand } from '../../../api/land/land.api';
import { Input, Button } from '../../../ui/button';

const LandForm = ({ onSuccess }) => {
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState({
        land_parcel_name: '', zone: '', city: '', location: '', area: '', 
        title: '', road_width: '', google_location: '', connectivity: '', advantages: '',
    });
    const [files, setFiles] = useState([]);

    const createMutation = useMutation({
        mutationFn: createLand,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['land'] });
            onSuccess();
        },
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        // Multer on the backend uses .array('land_files'), so collect files here
        setFiles(Array.from(e.target.files));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = new FormData();
        // Append all text fields
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        
        // Append all files under the key 'land_files' (matching Multer setup)
        files.forEach(file => data.append('land_files', file));

        createMutation.mutate(data);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">Add New Land Parcel</h2>
            
            <div className="grid grid-cols-2 gap-4">
                <Input type="text" name="land_parcel_name" placeholder="Land Parcel Name" value={formData.land_parcel_name} onChange={handleChange} required />
                <Input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
                <Input type="text" name="zone" placeholder="Zone" value={formData.zone} onChange={handleChange} />
                <Input type="number" name="area" placeholder="Area" value={formData.area} onChange={handleChange} />
                <Input type="text" name="title" placeholder="Title Status" value={formData.title} onChange={handleChange} />
                <Input type="number" name="road_width" placeholder="Road Width" value={formData.road_width} onChange={handleChange} />
                <Input type="url" name="google_location" placeholder="Google Location URL" value={formData.google_location} onChange={handleChange} className="col-span-2" />
            </div>

            <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">File Uploads (Property Card, Layout, etc.)</label>
                <Input type="file" multiple onChange={handleFileChange} />
            </div>
            
            <Button type="submit" className="w-full bg-primary-green" disabled={createMutation.isPending}>
                {createMutation.isPending ? 'Uploading...' : 'Create Land Parcel'}
            </Button>
        </form>
    );
};

export default LandForm;