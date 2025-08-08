import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';
import JobForm from '../components/JobForm';

export default function DashboardPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchJobs = async () => {
    try {
      const { data } = await api.get('/api/jobs');
      setJobs(data);
    } catch (error) {
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleAddJob = async jobData => {
    try {
      await api.post('/api/jobs', jobData);
      toast.success('Job created');
      setShowAddForm(false);
      fetchJobs();
    } catch (error) {
      toast.error('Failed to create job');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Jobs Dashboard</h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          {showAddForm ? 'Cancel' : 'Add Job'}
        </button>
      </div>

      {showAddForm && <JobForm onSubmit={handleAddJob} />}

      {loading ? (
        <p>Loading...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs found. Start by adding one.</p>
      ) : (
        <ul className="space-y-4">
          {jobs.map(job => (
            <li key={job._id} className="border p-4 rounded shadow flex justify-between items-center">
              <div>
                <h2 className="font-semibold text-lg">{job.title}</h2>
                <p>{job.company}</p>
                <p>Deadline: {new Date(job.deadline).toLocaleDateString()}</p>
                <p>Stage: {job.stage}</p>
              </div>
              {/* Add edit/delete buttons or links here if needed */}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

