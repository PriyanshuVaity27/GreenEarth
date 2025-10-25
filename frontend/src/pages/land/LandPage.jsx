// client/src/pages/land/LandPage.jsx
import React, { useState } from 'react';
import useGenericEntities from '../../hooks/queries/useGenericEntities';
import { createGenericMutations } from '../../hooks/mutations/useGenericMutations'; // For Update/Delete logic
import GenericList from '../../components/common/GenericList';
import FormModal from '../../components/common/FormModal';
import LandForm from '../../components/features/land/LandForm'; // Specialized Form

const ENDPOINT = '/land';
const QUERY_KEY = 'land';
const ENTITY_NAME = 'Land Parcel';

// Land uses generic mutations for update/delete, but a custom create mutation (LandForm handles it)
const { useUpdateEntity, useDeleteEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const LandPage = () => {
    const { data: land, isLoading, isError, error } = useGenericEntities(ENDPOINT, QUERY_KEY);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const columns = [
        { header: 'Parcel Name', accessor: 'land_parcel_name' },
        { header: 'City', accessor: 'city' },
        { header: 'Area', accessor: 'area' },
        { header: 'Zone', accessor: 'zone' },
        { header: 'Title', accessor: 'title' },
        { header: 'Creator', accessor: 'createdBy.username' },
    ];

    if (isLoading) return <div>Loading Land Parcels...</div>;
    if (isError) return <div>Error loading land: {error.message}</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Land Tracker</h1>
            <GenericList
                title="Land Parcels"
                entityName={ENTITY_NAME}
                columns={columns}
                data={land}
                // Use a functional component wrapper for the form to manage props
                FormComponent={() => <LandForm onSuccess={() => setIsModalOpen(false)} />}
                useUpdateMutation={useUpdateEntity}
                useDeleteMutation={useDeleteEntity}
                // Override the list's button to open the custom modal
                handleCustomAdd={() => setIsModalOpen(true)}
            />
             {/* Custom modal for LandForm */}
             <FormModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)}
                title="Add New Land Parcel"
            >
                <LandForm onSuccess={() => setIsModalOpen(false)} />
            </FormModal>
        </div>
    );
};

export default LandPage;