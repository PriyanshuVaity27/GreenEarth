// client/src/components/features/leads/LeadForm.jsx
import React, { useState, useEffect } from 'react';
import { useCreateLead } from '../../../hooks/mutations/useCreateLead';
import { useUpdateLead } from '../../../hooks/mutations/useUpdateDeleteLead';
import { useAuth } from '../../../context/AuthContext';
// ... (Import UI components: Input, Button, Select, etc.)

const initialLeadState = { 
  // Initialize all lead fields here
  inquiry_date: new Date().toISOString().split('T')[0],
  client_company: '', contact_person: '', contact_no: '', email: '',
  types_of_spaces: '', space_requirement: '', transaction_type: '', 
  budget: 0, city: '', location_preference: '', 
  // ... and so on
};

const LeadForm = ({ leadToEdit, onSuccess }) => {
  const [formData, setFormData] = useState(leadToEdit || initialLeadState);
  const { isAdmin } = useAuth();
  
  const createMutation = useCreateLead();
  const updateMutation = useUpdateLead();

  const isEditing = !!leadToEdit;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isEditing) {
      // Create is direct for both roles
      createMutation.mutate(formData, { onSuccess });
    } else {
      // Update logic: Admin vs Employee
      const mutationData = { id: leadToEdit._id, data: formData };
      updateMutation.mutate(mutationData, { onSuccess });
    }
  };

  const loading = createMutation.isPending || updateMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold">
        {isEditing ? `Edit Lead (Role: ${isAdmin ? 'Admin' : 'Employee'})` : 'Create New Lead'}
      </h2>

      {/* Input Fields */}
      <input type="date" name="inquiry_date" value={formData.inquiry_date} onChange={handleChange} />
      <input type="text" name="client_company" placeholder="Client Company" value={formData.client_company} onChange={handleChange} />
      {/* ... Add all other 20+ fields here ... */}

      {/* Submission Button */}
      <button type="submit" disabled={loading} className="w-full p-2 text-white bg-blue-600 rounded">
        {isEditing 
          ? (isAdmin ? 'Save Changes' : 'Request Update')
          : 'Create Lead'}
      </button>

      {/* Status Messages */}
      {updateMutation.isSuccess && !isAdmin && (
        <p className="text-orange-500">Update request submitted for approval.</p>
      )}
      {/* ... Error handling ... */}
    </form>
  );
};

export default LeadForm;