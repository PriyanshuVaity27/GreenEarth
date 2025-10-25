// client/src/hooks/mutations/useUpdateDeleteLead.js
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateLead, deleteLead } from '../../api/leads/leads.api';
import { useAuth } from '../../context/AuthContext'; 

const useUpdateLead = () => {
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();
  
  return useMutation({
    mutationFn: updateLead,
    onSuccess: (data) => {
      // If Admin, the update is direct (status 200), so invalidate
      if (isAdmin) {
        queryClient.invalidateQueries({ queryKey: ['leads'] });
      } else {
        // Employee submitted a request (status 202) - notify user about pending action
        console.log("Update request submitted:", data.message);
        // Also invalidate the 'pending-actions' list for the Admin
        queryClient.invalidateQueries({ queryKey: ['pending-actions'] }); 
      }
    },
  });
};

const useDeleteLead = () => {
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();

  return useMutation({
    mutationFn: deleteLead,
    onSuccess: (data) => {
      if (isAdmin) {
        queryClient.invalidateQueries({ queryKey: ['leads'] });
      } else {
        console.log("Delete request submitted:", data.message);
        queryClient.invalidateQueries({ queryKey: ['pending-actions'] });
      }
    },
  });
};

export { useUpdateLead, useDeleteLead };