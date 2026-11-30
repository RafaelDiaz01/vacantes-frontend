import React, { useState } from 'react';
import AdminJobList from './AdminJobList';
import { adminJobsData } from '../../data/adminJobsData.js';

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState(adminJobsData);

  const handleDelete = (id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  const handleToggleStatus = (id) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? { ...j, status: j.status === 'activa' ? 'inactiva' : 'activa' }
          : j
      )
    );
  };

  const handleEdit = (job) => {
    console.log('Editar vacante:', job);
  };

  const handleCreate = () => {
    console.log('Crear nueva vacante');
  };

  return (
    <AdminJobList
      jobs={jobs}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onToggleStatus={handleToggleStatus}
      onCreate={handleCreate}
    />
  );
}