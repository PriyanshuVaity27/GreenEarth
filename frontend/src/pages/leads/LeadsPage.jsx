// client/src/pages/leads/LeadsPage.jsx
import React, { useState } from 'react';
import useLeads from '../../hooks/queries/useLeads';
import { useDeleteLead } from '../../hooks/mutations/useUpdateDeleteLead';
import { useAuth } from '../../context/AuthContext';
import DataTable from '../../components/common/DataTable'; // Placeholder
import FormModal from '../../components/common/FormModal'; // Placeholder
import LeadForm from '../../components/features/leads/LeadForm';

const LeadsPage = () => {
  const { data: leads, isLoading, isError, error } = useLeads();
  const { isAdmin } = useAuth();
  const deleteMutation = useDeleteLead();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  const handleEdit = (lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(isAdmin 
        ? "Are you sure you want to permanently delete this lead?" 
        : "Are you sure you want to request deletion of this lead?")) {
      deleteMutation.mutate(id);
    }
  };

  const leadColumns = [
    { header: 'Inquiry No', accessor: 'inquiry_no' },
    { header: 'Company', accessor: 'client_company' },
    { header: 'Contact', accessor: 'contact_person' },
    { header: 'Status', accessor: 'status' },
    { header: 'Managed By', accessor: 'lead_managed_by' },
    { header: 'Creator', accessor: 'createdBy.username' }, // Displaying the creator
    { header: 'Actions', render: (lead) => (
      <div className="space-x-2">
        <button onClick={() => handleEdit(lead)} className="text-blue-600 hover:underline">
          {isAdmin ? 'Edit' : 'Request Update'}
        </button>
        <button onClick={() => handleDelete(lead._id)} className="text-red-600 hover:underline">
          {isAdmin ? 'Delete' : 'Request Delete'}
        </button>
      </div>
    )}
  ];

  if (isLoading) return <div>Loading Leads...</div>;
  if (isError) return <div>Error loading leads: {error.message}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Lead Tracker ({leads.length} Visible)</h1>
        <button 
          onClick={() => { setSelectedLead(null); setIsModalOpen(true); }}
          className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
        >
          + Add New Lead
        </button>
      </div>

      <DataTable columns={leadColumns} data={leads} />

      <FormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={selectedLead ? 'Edit Lead' : 'Create Lead'}
      >
        <LeadForm 
          leadToEdit={selectedLead}
          onSuccess={() => setIsModalOpen(false)}
        />
      </FormModal>
    </div>
  );
};

export default LeadsPage;