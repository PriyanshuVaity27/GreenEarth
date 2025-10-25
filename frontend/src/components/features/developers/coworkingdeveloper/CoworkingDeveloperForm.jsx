// client/src/components/features/developers/coworking/CoworkingDeveloperForm.jsx
import React from 'react';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import DeveloperCompanyForm from '../shared/DeveloperCompanyForm';

const ENDPOINT = '/developers/coworking';
const QUERY_KEY = 'coworkingDevelopers';
const ENTITY_NAME = 'Coworking Developer';
const ENTITY_TYPE = 'coworking';

const { useUpdateEntity, useCreateEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const CoworkingDeveloperForm = (props) => {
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

export default CoworkingDeveloperForm;