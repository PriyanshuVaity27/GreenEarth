// client/src/components/features/developers/warehouse/WarehouseDeveloperList.jsx
import React from 'react';
import useGenericEntities from '../../../../hooks/queries/useGenericEntities';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import GenericList from '../../../common/GenericList';
import WarehouseDeveloperForm from './WarehouseDeveloperForm';

const ENDPOINT = '/developers/warehouse';
const QUERY_KEY = 'warehouseDevelopers';
const ENTITY_NAME = 'Warehouse Developer';

const { useUpdateEntity, useDeleteEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const WarehouseDeveloperList = () => {
    const { data: developers, isLoading, isError, error } = useGenericEntities(ENDPOINT, QUERY_KEY);

    const columns = [
        { header: 'Company Name', accessor: 'name' },
        { header: 'Grade', accessor: 'grade' },
        { header: 'Warehouses', accessor: 'no_of_warehouses' },
        { header: 'Head Office', accessor: 'head_office_city' },
        { header: 'Creator', accessor: 'createdBy.username' },
    ];

    if (isLoading) return <div>Loading Warehouse Developers...</div>;
    if (isError) return <div>Error loading developers: {error.message}</div>;

    return (
        <GenericList
            title="Warehouse Developers"
            entityName={ENTITY_NAME}
            columns={columns}
            data={developers}
            FormComponent={WarehouseDeveloperForm}
            useUpdateMutation={useUpdateEntity}
            useDeleteMutation={useDeleteEntity}
        />
    );
};

export default WarehouseDeveloperList;