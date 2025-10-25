// client/src/components/features/developers/mall/MallDeveloperForm.jsx
import React from 'react';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import DeveloperCompanyForm from '../shared/DeveloperCompanyForm';

const ENDPOINT = '/developers/mall';
const QUERY_KEY = 'mallDevelopers';
const ENTITY_NAME = 'Mall Developer';
const ENTITY_TYPE = 'mall';

const { useUpdateEntity, useCreateEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const MallDeveloperForm = (props) => {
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

export default MallDeveloperForm;