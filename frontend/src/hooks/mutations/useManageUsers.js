// client/src/hooks/mutations/useManageUsers.js
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { registerEmployee, deleteEmployee } from '../../api/auth.api';

const useRegisterEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: registerEmployee,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employees'] });
        },
    });
};

const useDeleteEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteEmployee,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employees'] });
        },
    });
};

export { useRegisterEmployee, useDeleteEmployee };