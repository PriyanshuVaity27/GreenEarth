// client/src/components/features/developers/warehouse/WarehouseDeveloperForm.jsx
import React from 'react';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import DeveloperCompanyForm from '../shared/DeveloperCompanyForm';

const ENDPOINT = '/developers/warehouse';
const QUERY_KEY = 'warehouseDevelopers';
const ENTITY_NAME = 'Warehouse Developer';
const ENTITY_TYPE = 'warehouse';

const { useUpdateEntity, useCreateEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const WarehouseDeveloperForm = (props) => {
    return (
        <DeveloperCompanyForm 
            {...props} 
            useCreateMutation={useCreateEntity} 
            useUpdateMutation={useUpdateEntity} 
            entityName={ENTITY_NAME}
            type={ENTITY_TYPE}
        />
    );
};

export default WarehouseDeveloperForm;