// client/src/components/features/developers/coworking/CoworkingDeveloperList.jsx
import React from 'react';
import useGenericEntities from '../../../../hooks/queries/useGenericEntities';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import GenericList from '../../../common/GenericList';
import CoworkingDeveloperForm from './CoworkingDeveloperForm';

const ENDPOINT = '/developers/coworking';
const QUERY_KEY = 'coworkingDevelopers';
const ENTITY_NAME = 'Coworking Developer';

const { useUpdateEntity, useDeleteEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const CoworkingDeveloperList = () => {
    const { data: developers, isLoading, isError, error } = useGenericEntities(ENDPOINT, QUERY_KEY);

    const columns = [
        { header: 'Company Name', accessor: 'name' },
        { header: 'Grade', accessor: 'grade' },
        { header: 'Spaces', accessor: 'no_of_coworking_spaces' },
        { header: 'Head Office', accessor: 'head_office_city' },
        { header: 'Creator', accessor: 'createdBy.username' },
    ];

    if (isLoading) return <div>Loading Coworking Developers...</div>;
    if (isError) return <div>Error loading developers: {error.message}</div>;

    return (
        <GenericList
            title="Coworking Developers"
            entityName={ENTITY_NAME}
            columns={columns}
            data={developers}
            FormComponent={CoworkingDeveloperForm}
            useUpdateMutation={useUpdateEntity}
            useDeleteMutation={useDeleteEntity}
        />
    );
};

export default CoworkingDeveloperList;