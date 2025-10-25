// client/src/components/features/developers/mall/MallDeveloperList.jsx
import React from 'react';
import useGenericEntities from '../../../../hooks/queries/useGenericEntities';
import { createGenericMutations } from '../../../../hooks/mutations/useGenericMutations';
import GenericList from '../../../common/GenericList';
import MallDeveloperForm from './MallDeveloperForm';

const ENDPOINT = '/developers/mall';
const QUERY_KEY = 'mallDevelopers';
const ENTITY_NAME = 'Mall Developer';

const { useUpdateEntity, useDeleteEntity } = createGenericMutations(ENDPOINT, QUERY_KEY);

const MallDeveloperList = () => {
    const { data: developers, isLoading, isError, error } = useGenericEntities(ENDPOINT, QUERY_KEY);

    const columns = [
        { header: 'Company Name', accessor: 'name' },
        { header: 'Grade', accessor: 'grade' },
        { header: 'Malls', accessor: 'no_of_malls' },
        { header: 'Presence', accessor: 'presence_city' },
        { header: 'Creator', accessor: 'createdBy.username' },
    ];

    if (isLoading) return <div>Loading Mall Developers...</div>;
    if (isError) return <div>Error loading developers: {error.message}</div>;

    return (
        <GenericList
            title="Mall Developers"
            entityName={ENTITY_NAME}
            columns={columns}
            data={developers}
            FormComponent={MallDeveloperForm}
            useUpdateMutation={useUpdateEntity}
            useDeleteMutation={useDeleteEntity}
        />
    );
};

export default MallDeveloperList;