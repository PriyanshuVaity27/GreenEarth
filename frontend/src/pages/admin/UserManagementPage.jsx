// client/src/pages/admin/UserManagementPage.jsx
import React, { useState } from 'react';
import useEmployees from '../../hooks/queries/useUsers'; // Needs to fetch all users
import { useRegisterEmployee, useDeleteEmployee } from '../../hooks/mutations/useManageUsers';
import { Input, Button } from '../../components/ui/button';
import DataTable from '../../components/common/DataTable';
import FormModal from '../../components/common/FormModal';

const initialNewEmployee = { username: '', password: '' };

const UserManagementPage = () => {
  const { data: employees, isLoading, isError } = useEmployees();
  const registerMutation = useRegisterEmployee();
  const deleteMutation = useDeleteEmployee();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState(initialNewEmployee);

  const handleDelete = (id, username) => {
    if (window.confirm(`Are you sure you want to delete employee: ${username}?`)) {
        deleteMutation.mutate(id);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    registerMutation.mutate(newEmployee, {
      onSuccess: () => {
        setNewEmployee(initialNewEmployee);
        setIsModalOpen(false);
      },
      // Error notification logic using useNotification hook
    });
  };

  const employeeColumns = [
    { header: 'Username', accessor: 'username' },
    { header: 'Role', accessor: 'role' },
    { header: 'Joined', accessor: 'createdAt', render: (user) => new Date(user.createdAt).toLocaleDateString() },
    { header: 'Actions', render: (user) => (
      user.role === 'employee' ? (
        <Button 
          variant="destructive" 
          size="sm"
          onClick={() => handleDelete(user._id, user.username)}
          disabled={deleteMutation.isPending}
        >
          Delete
        </Button>
      ) : (
        <span className="text-gray-500">ADMIN</span>
      )
    )},
  ];

  if (isLoading) return <div>Loading User Data...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">User Management ({employees?.length || 0} Total)</h1>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary-blue hover:bg-primary-blue/90"
        >
          + Add New Employee
        </Button>
      </div>

      <DataTable columns={employeeColumns} data={employees || []} />

      <FormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Register New Employee"
      >
        <form onSubmit={handleRegister} className="space-y-4">
          <Input 
            type="text" 
            placeholder="Username" 
            value={newEmployee.username}
            onChange={(e) => setNewEmployee({...newEmployee, username: e.target.value})}
            required
          />
          <Input 
            type="password" 
            placeholder="Password" 
            value={newEmployee.password}
            onChange={(e) => setNewEmployee({...newEmployee, password: e.target.value})}
            required
          />
          <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? 'Registering...' : 'Register Employee'}
          </Button>
        </form>
      </FormModal>
    </div>
  );
};

export default UserManagementPage;