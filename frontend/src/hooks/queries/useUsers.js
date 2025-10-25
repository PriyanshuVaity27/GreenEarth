// client/src/hooks/queries/useUsers.js
import { useQuery } from '@tanstack/react-query';
import { getEmployees } from '../../api/auth.api';

const useEmployees = () => {
  // NOTE: We need to ensure the getEmployees endpoint is created on the backend
  return useQuery({
    queryKey: ['employees'],
    queryFn: getEmployees,
    staleTime: 60000, 
    // This hook is only used by the AdminRoute, so we don't need role-based checks here
  });
};

export default useEmployees;