// client/src/components/features/developers/corporate/CorporateDeveloperForm.jsx
import React from 'react';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import DeveloperCompanyForm from '../shared/DeveloperCompanyForm';

// Define API constants specific to this entity
const ENDPOINT = '/developers/corporate';
const QUERY_KEY = 'corporateDevelopers';
const ENTITY_NAME = 'Corporate Developer';
const ENTITY_TYPE = 'corporate';

// Create specific mutations hooks for this entity
const { useUpdateEntity, useCreateEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const CorporateDeveloperForm = (props) => {
    // This wrapper uses the specific hooks and passes configuration to the shared form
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

export default CorporateDeveloperForm;