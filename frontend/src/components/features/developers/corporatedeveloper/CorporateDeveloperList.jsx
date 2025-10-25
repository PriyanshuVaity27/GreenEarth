// client/src/components/features/developers/corporate/CorporateDeveloperList.jsx
import React from 'react';
import useGenericEntities from '../../../../hooks/queries/useGenericEntities';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import GenericList from '../../../common/GenericList';
import CorporateDeveloperForm from './CorporateDeveloperForm'; // Import the specific form

const ENDPOINT = '/developers/corporate';
const QUERY_KEY = 'corporateDevelopers';
const ENTITY_NAME = 'Corporate Developer';

// Create all three specific mutation hooks
const { useUpdateEntity, useDeleteEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const CorporateDeveloperList = () => {
    const { data: developers, isLoading, isError, error } = useGenericEntities(ENDPOINT, QUERY_KEY);

    const columns = [
        { header: 'Company Name', accessor: 'name' },
        { header: 'Grade', accessor: 'grade' },
        { header: 'Buildings', accessor: 'no_of_buildings' },
        { header: 'Presence', accessor: 'presence_city' },
        { header: 'Creator', accessor: 'createdBy.username' },
    ];

    if (isLoading) return <div>Loading Corporate Developers...</div>;
    if (isError) return <div>Error loading developers: {error.message}</div>;

    return (
        <GenericList
            title="Corporate Developers"
            entityName={ENTITY_NAME}
            columns={columns}
            data={developers}
            FormComponent={CorporateDeveloperForm}
            useUpdateMutation={useUpdateEntity}
            useDeleteMutation={useDeleteEntity}
        />
    );
};

export default CorporateDeveloperList;