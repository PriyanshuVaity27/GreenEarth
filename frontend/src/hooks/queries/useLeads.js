// client/src/hooks/queries/useLeads.js
import { useQuery } from '@tanstack/react-query'; // Assuming TanStack Query setup
import { fetchLeads } from '../../api/leads/leads.api';

const useLeads = () => {
  return useQuery({
    queryKey: ['leads'],
    queryFn: fetchLeads,
    staleTime: 60000, // Data considered fresh for 1 minute
  });
};

export default useLeads;