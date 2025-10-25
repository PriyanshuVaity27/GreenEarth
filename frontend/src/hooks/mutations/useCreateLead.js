// client/src/hooks/mutations/useCreateLead.js
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createLead } from '../../api/leads/leads.api';

const useCreateLead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createLead,
    onSuccess: () => {
      // Invalidate the 'leads' query to refetch new data
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
    // Optional: onError handling
  });
};

export default useCreateLead;